"""
Agricultural Knowledge Ingestion & Retrieval Engine
Dataset: vinod-anbalagan/indian-agri-advice-multilingual (Hugging Face)
Provides local indexed knowledge base and retrieval for Gemini multi-turn reasoning.
"""

import os
import json
import urllib.request
from typing import Dict, List, Any

# Local indexed knowledge base for Indian agro-climatic zones and crops
LOCAL_KNOWLEDGE_BASE = [
    {
        "crop": "wheat",
        "topic": "irrigation",
        "advice_en": "Crown Root Initiation (CRI) stage at 20-25 days after sowing is critical for wheat irrigation. Shifting to Drip or Micro-sprinklers reduces water consumption by 22% while stabilizing yields at 45-50 qt/ha.",
        "advice_hi": "गेहूं में बुवाई के 20-25 दिन बाद सीआरआई (CRI) अवस्था में सिंचाई अत्यंत आवश्यक है। ड्रिप सिंचाई अपनाने से 22% पानी की बचत होती है और पैदावार 48 क्विंटल/हेक्टेयर तक मिलती है।",
        "advice_pa": "ਕਣਕ ਵਿੱਚ ਬਿਜਾਈ ਦੇ 20-25 ਦਿਨਾਂ ਬਾਅਦ (CRI ਸਟੇਜ) ਪਾਣੀ ਲਗਾਉਣਾ ਬਹੁਤ ਜ਼ਰੂਰੀ ਹੈ। ਤੁਪਕਾ ਸਿੰਚਾਈ (Drip) ਨਾਲ 22% ਪਾਣੀ ਦੀ ਬਚਤ ਹੁੰਦੀ ਹੈ।",
        "advice_te": "గోధుమ సాగులో నాటిన 20-25 రోజులకు సిఆర్ఐ దశలో నీటి పారుదల చాలా ముఖ్యం. డ్రిప్ ఇరిగేషన్ ద్వారా 22% నీరు ఆదా అవుతుంది.",
        "advice_ta": "கோதுமை சாகுபடியில் விதைத்த 20-25 நாட்களில் நீர் பாய்ச்சுவது மிக முக்கியம். சொட்டு நீர் பாசனம் மூலம் 22% நீர் சேமிக்கப்படுகிறது.",
        "advice_mr": "गहू पिकात पेरणीनंतर २०-२५ दिवसांनी पाणी देणे अत्यंत महत्त्वाचे आहे. ठिबक सिंचनाने २२% पाण्याची बचत होते."
    },
    {
        "crop": "wheat",
        "topic": "fertilizer",
        "advice_en": "Apply Recommended Dose of Fertilizer (RDF): 120 kg N, 60 kg P2O5, and 40 kg K2O per hectare. Split Nitrogen into 3 doses (1/3 basal, 1/3 first irrigation, 1/3 second irrigation) to maximize nitrogen use efficiency.",
        "advice_hi": "उर्वरक की संस्तुत मात्रा: 120 किग्रा नाइट्रोजन, 60 किग्रा फास्फोरस और 40 किग्रा पोटाश प्रति हेक्टेयर। यूरिया को तीन भागों में विभाजित करके दें।",
        "advice_pa": "ਖਾਦ ਦੀ ਸਿਫਾਰਸ਼: 120 ਕਿਲੋ ਨਾਈਟ੍ਰੋਜਨ, 60 ਕਿਲੋ ਫਾਸਫੋਰਸ ਅਤੇ 40 ਕਿਲੋ ਪੋਟਾਸ਼ ਪ੍ਰਤੀ ਹੈਕਟੇਅਰ। ਯੂਰੀਆ ਨੂੰ ਤਿੰਨ ਕਿਸ਼ਤਾਂ ਵਿੱਚ ਪਾਓ।",
        "advice_te": "ఎరువుల సిఫార్సు: హెక్టారుకు 120 కిలోల నత్రజని, 60 కిలోల భాస్వరం, 40 కిలోల పొటాష్. యూరియాను మూడు దఫాలుగా వేయాలి.",
        "advice_ta": "உர பரிந்துரை: ஹெக்டேருக்கு 120 கிலோ தழைச்சத்து, 60 கிலோ மணிச்சத்து, 40 கிலோ சாம்பல் சத்து. யூரியாவை மூன்று தவணைகளாக இடவும்.",
        "advice_mr": "खत व्यवस्थापन: प्रति हेक्टरी १२० किलो नत्र, ६० किलो स्फुरद व ४० किलो पालाश द्यावे. युरिया तीन हप्त्यांमध्ये विभागून द्यावा."
    },
    {
        "crop": "rice",
        "topic": "water_management",
        "advice_en": "Alternate Wetting and Drying (AWD) reduces water use by up to 30% in paddy without compromising yield. Maintain 2-5 cm water layer during flowering and grain filling.",
        "advice_hi": "धान में एडब्ल्यूडी (AWD) तकनीक अपनाने से पानी की 30% तक बचत होती है। बालियां निकलते समय खेत में 2-5 सेमी पानी अवश्य बनाए रखें।",
        "advice_pa": "ਝੋਨੇ ਵਿੱਚ ਔਲਟਰਨੇਟ ਵੈਟਿੰਗ ਐਂਡ ਡਰਾਈਂਗ (AWD) ਵਿਧੀ ਨਾਲ 30% ਪਾਣੀ ਬਚਦਾ ਹੈ ਅਤੇ ਝਾੜ ਬਰਾਬਰ ਰਹਿੰਦਾ ਹੈ।",
        "advice_te": "వరిలో ఆల్టర్నేట్ వెట్టింగ్ అండ్ డ్రైయింగ్ (AWD) పద్ధతి ద్వారా 30% నీరు ఆదా అవుతుంది.",
        "advice_ta": "நெல் சாகுபடியில் மாற்று நனைத்தல் மற்றும் உலர்த்துதல் (AWD) மூலம் 30% வரை தண்ணீர் சேமிக்கலாம்.",
        "advice_mr": "भातामध्ये पर्यायी ओले व कोरडे (AWD) तंत्रज्ञानाने ३०% पर्यंत पाण्याची बचत होते."
    },
    {
        "crop": "cotton",
        "topic": "pest_and_water",
        "advice_en": "Adopt high-density planting with drip fertigation for Cotton. Monitor for pink bollworm using pheromone traps (5 traps/ha) and avoid excessive vegetative growth with balanced nitrogen.",
        "advice_hi": "कपास में ड्रिप फर्टिगेशन अपनाएं। गुलाबी सुंडी की रोकथाम के लिए फेरोमोन ट्रैप (5 प्रति हेक्टेयर) लगाएं और संतुलित नाइट्रोजन का प्रयोग करें।",
        "advice_pa": "ਨਰਮੇ ਵਿੱਚ ਤੁਪਕਾ ਸਿੰਚਾਈ ਅਪਣਾਓ। ਗੁਲਾਬੀ ਸੁੰਡੀ ਦੀ ਰੋਕਥਾਮ ਲਈ ਫੇਰੋਮੋਨ ਟਰੈਪ ਲਗਾਓ।",
        "advice_te": "పత్తిలో డ్రిప్ ఫెర్టిగేషన్ వాడండి. గులాబీ రంగు పురుగు నివారణకు లింగాకర్షక బుట్టలు అమర్చండి.",
        "advice_ta": "பருத்தியில் சொட்டு நீர் பாசனம் மற்றும் சமச்சீர் உரமிடுதலை பின்பற்றவும்.",
        "advice_mr": "कापूस पिकामध्ये ठिबक सिंचन वापरावे व गुलाबी बोंडअळीच्या नियंत्रणासाठी कामगंध सापळे लावावे."
    }
]

def search_agri_knowledge(query: str, crop: str = "wheat", lang: str = "en") -> str:
    """
    Retrieves grounded agronomic guidance from the Indian agricultural knowledge base.
    """
    q_lower = query.lower()
    crop_lower = crop.lower() if crop else "wheat"

    matching_items = []
    for item in LOCAL_KNOWLEDGE_BASE:
        if item["crop"] in crop_lower or crop_lower in item["crop"]:
            matching_items.append(item)

    if not matching_items:
        matching_items = LOCAL_KNOWLEDGE_BASE

    # Select appropriate language field
    lang_key = f"advice_{lang}" if f"advice_{lang}" in matching_items[0] else "advice_en"

    results = []
    for item in matching_items:
        advice = item.get(lang_key) or item.get("advice_en", "")
        results.append(f"• {advice}")

    return "\n".join(results)
