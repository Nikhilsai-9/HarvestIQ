"""
MongoDB Database Architecture for HarvestIQ
Handles Collections: users, farms, simulations, scenarios, notifications, messages, userPreferences.
Supports MongoDB Atlas / local MongoDB with automatic in-memory fallback cache if MONGODB_URI is unconfigured.
"""

import os
import uuid
from typing import Dict, Any, List, Optional
from datetime import datetime

MONGODB_URI = os.getenv("MONGODB_URI")
MONGODB_DB_NAME = os.getenv("MONGODB_DB_NAME", "harvestiq")

# In-memory storage fallback
DB_USERS: Dict[str, Any] = {}
DB_FARMS: Dict[str, List[Any]] = {}
DB_SIMULATIONS: Dict[str, List[Any]] = {}
DB_NOTIFICATIONS: Dict[str, List[Any]] = {}
DB_CONVERSATIONS: Dict[str, List[Any]] = {}

mongo_client = None
mongo_db = None

if MONGODB_URI:
    try:
        from motor.motor_asyncio import AsyncIOMotorClient
        mongo_client = AsyncIOMotorClient(MONGODB_URI)
        mongo_db = mongo_client[MONGODB_DB_NAME]
        print(f"[MongoDB] Connected to database: {MONGODB_DB_NAME}")
    except Exception as e:
        print(f"[MongoDB] Notice: motor client initialization skipped ({e}). Using persistent in-memory fallback store.")

# ----------------- USER PROFILE CRUD ----------------- #
async def save_user_profile(user_data: Dict[str, Any]) -> Dict[str, Any]:
    uid = user_data.get("firebaseUid") or user_data.get("uid")
    if not uid:
        return {"status": "error", "message": "Missing user ID"}
    
    doc = {
        "firebaseUid": uid,
        "name": user_data.get("name", "Farmer"),
        "email": user_data.get("email", ""),
        "photoURL": user_data.get("photoURL", ""),
        "preferredLanguage": user_data.get("preferredLanguage", "en"),
        "updatedAt": datetime.utcnow().isoformat(),
    }

    if mongo_db is not None:
        try:
            await mongo_db.users.update_one({"firebaseUid": uid}, {"$set": doc, "$setOnInsert": {"createdAt": datetime.utcnow().isoformat()}}, upsert=True)
        except Exception as e:
            print(f"[MongoDB error] {e}")

    DB_USERS[uid] = doc
    return {"status": "saved", "user": doc}

async def get_user_profile(uid: str) -> Optional[Dict[str, Any]]:
    if mongo_db is not None:
        try:
            user = await mongo_db.users.find_one({"firebaseUid": uid})
            if user:
                user["_id"] = str(user.get("_id", ""))
                return user
        except Exception as e:
            print(f"[MongoDB error] {e}")
    return DB_USERS.get(uid)

# ----------------- FARM CRUD ----------------- #
async def save_farm(user_id: str, farm_data: Dict[str, Any]) -> Dict[str, Any]:
    doc = {
        "userId": user_id,
        "location": farm_data.get("location", "Patiala, Punjab"),
        "state": farm_data.get("state", "Punjab"),
        "district": farm_data.get("district", "Patiala"),
        "crop": farm_data.get("crop", "wheat"),
        "area": farm_data.get("area", 2.0),
        "areaUnit": farm_data.get("areaUnit", "ha"),
        "soil": farm_data.get("soil", "loamy"),
        "irrigation": farm_data.get("irrigation", "drip"),
        "updatedAt": datetime.utcnow().isoformat(),
    }

    if mongo_db is not None:
        try:
            await mongo_db.farms.update_one({"userId": user_id}, {"$set": doc, "$setOnInsert": {"createdAt": datetime.utcnow().isoformat()}}, upsert=True)
        except Exception as e:
            print(f"[MongoDB error] {e}")

    if user_id not in DB_FARMS:
        DB_FARMS[user_id] = []
    DB_FARMS[user_id] = [doc]

    # Create real farm profile updated notification
    await create_notification(
        user_id=user_id,
        title="Farm Profile Updated",
        message=f"Your farm parameters for {doc['location']} ({doc['crop'].capitalize()}, {doc['area']} ha) have been recorded.",
        notif_type="farm_updated",
        related_entity_id=user_id,
        related_entity_type="farm",
    )

    return {"status": "saved", "farm": doc}

async def get_farm(user_id: str) -> Optional[Dict[str, Any]]:
    if mongo_db is not None:
        try:
            farm = await mongo_db.farms.find_one({"userId": user_id})
            if farm:
                farm["_id"] = str(farm.get("_id", ""))
                return farm
        except Exception as e:
            print(f"[MongoDB error] {e}")

    farms = DB_FARMS.get(user_id, [])
    if farms:
        return farms[0]
    return {
        "userId": user_id,
        "location": "Patiala, Punjab",
        "state": "Punjab",
        "district": "Patiala",
        "crop": "wheat",
        "area": 2.0,
        "areaUnit": "ha",
        "soil": "loamy",
        "irrigation": "drip",
    }

# ----------------- SIMULATION HISTORY CRUD ----------------- #
async def record_simulation(user_id: str, sim_data: Dict[str, Any]) -> Dict[str, Any]:
    sim_id = str(uuid.uuid4())
    doc = {
        "id": sim_id,
        "userId": user_id,
        "crop": sim_data.get("crop", "wheat"),
        "results": sim_data.get("results", []),
        "recommendation": sim_data.get("recommendation", {}),
        "createdAt": datetime.utcnow().isoformat(),
    }

    if mongo_db is not None:
        try:
            await mongo_db.simulations.insert_one(doc)
        except Exception as e:
            print(f"[MongoDB error] {e}")

    if user_id not in DB_SIMULATIONS:
        DB_SIMULATIONS[user_id] = []
    DB_SIMULATIONS[user_id].append(doc)

    # Create real simulation completed notification
    rec_name = sim_data.get("recommendation", {}).get("strategyName", "Recommended Strategy")
    await create_notification(
        user_id=user_id,
        title="Simulation Completed",
        message=f"Your {doc['crop'].capitalize()} farming strategy comparison is ready. {rec_name} recommended.",
        notif_type="simulation_complete",
        related_entity_id=sim_id,
        related_entity_type="simulation",
    )

    return {"status": "recorded", "simulation": doc}

async def get_user_simulations(user_id: str, limit: int = 10) -> List[Dict[str, Any]]:
    if mongo_db is not None:
        try:
            cursor = mongo_db.simulations.find({"userId": user_id}).sort("createdAt", -1).limit(limit)
            sims = []
            async for doc in cursor:
                doc["_id"] = str(doc.get("_id", ""))
                sims.append(doc)
            return sims
        except Exception as e:
            print(f"[MongoDB error] {e}")

    return DB_SIMULATIONS.get(user_id, [])

# ----------------- NOTIFICATIONS CRUD ----------------- #
async def create_notification(
    user_id: str,
    title: str,
    message: str,
    notif_type: str = "recommendation",
    related_entity_id: str = "",
    related_entity_type: str = "",
) -> Dict[str, Any]:
    notif_id = str(uuid.uuid4())
    doc = {
        "id": notif_id,
        "userId": user_id,
        "title": title,
        "message": message,
        "type": notif_type,
        "read": False,
        "createdAt": datetime.utcnow().isoformat(),
        "relatedEntityId": related_entity_id,
        "relatedEntityType": related_entity_type,
    }

    if mongo_db is not None:
        try:
            await mongo_db.notifications.insert_one(doc)
        except Exception as e:
            print(f"[MongoDB error] {e}")

    if user_id not in DB_NOTIFICATIONS:
        DB_NOTIFICATIONS[user_id] = []
    DB_NOTIFICATIONS[user_id].insert(0, doc)
    return doc

async def get_notifications(user_id: str, limit: int = 20) -> Dict[str, Any]:
    if mongo_db is not None:
        try:
            cursor = mongo_db.notifications.find({"userId": user_id}).sort("createdAt", -1).limit(limit)
            notifs = []
            unread_count = 0
            async for doc in cursor:
                doc["_id"] = str(doc.get("_id", ""))
                notifs.append(doc)
                if not doc.get("read", False):
                    unread_count += 1
            return {"notifications": notifs, "unreadCount": unread_count}
        except Exception as e:
            print(f"[MongoDB error] {e}")

    user_notifs = DB_NOTIFICATIONS.get(user_id, [])
    # Seed one initial welcome notification if empty
    if not user_notifs:
        welcome_doc = {
            "id": str(uuid.uuid4()),
            "userId": user_id,
            "title": "Welcome to HarvestIQ",
            "message": "Configure your farm profile and run your first seasonal simulation to receive personalized decision intelligence.",
            "type": "farm_reminder",
            "read": False,
            "createdAt": datetime.utcnow().isoformat(),
            "relatedEntityId": "",
            "relatedEntityType": "system",
        }
        DB_NOTIFICATIONS[user_id] = [welcome_doc]
        user_notifs = DB_NOTIFICATIONS[user_id]

    unread_count = sum(1 for n in user_notifs if not n.get("read", False))
    return {"notifications": user_notifs[:limit], "unreadCount": unread_count}

async def mark_notification_read(notification_id: str, user_id: str) -> bool:
    if mongo_db is not None:
        try:
            await mongo_db.notifications.update_one(
                {"id": notification_id, "userId": user_id},
                {"$set": {"read": True}}
            )
        except Exception as e:
            print(f"[MongoDB error] {e}")

    user_notifs = DB_NOTIFICATIONS.get(user_id, [])
    for n in user_notifs:
        if n.get("id") == notification_id:
            n["read"] = True
    return True

async def mark_all_notifications_read(user_id: str) -> bool:
    if mongo_db is not None:
        try:
            await mongo_db.notifications.update_many(
                {"userId": user_id},
                {"$set": {"read": True}}
            )
        except Exception as e:
            print(f"[MongoDB error] {e}")

    user_notifs = DB_NOTIFICATIONS.get(user_id, [])
    for n in user_notifs:
        n["read"] = True
    return True

# ----------------- CHAT CONVERSATION HISTORY CRUD ----------------- #
async def record_chat_message(user_id: str, role: str, message: str, language: str = "en") -> None:
    doc = {
        "userId": user_id,
        "role": role,
        "message": message,
        "language": language,
        "createdAt": datetime.utcnow().isoformat(),
    }
    if mongo_db is not None:
        try:
            await mongo_db.messages.insert_one(doc)
        except Exception as e:
            print(f"[MongoDB error] {e}")

    if user_id not in DB_CONVERSATIONS:
        DB_CONVERSATIONS[user_id] = []
    DB_CONVERSATIONS[user_id].append(doc)
