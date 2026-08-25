# HarvestIQ — System Architecture Document

## Overview
**HarvestIQ** is an AI-powered agricultural decision intelligence platform designed to help farmers simulate uncertain weather, evaluate input cost risks, and choose resilient farming strategies.

---

## 🏛️ System Architecture Diagram

```
+-----------------------------------------------------------------------------------+
|                              HARVESTIQ CLIENT (Next.js 14)                         |
|                                                                                   |
|  +--------------------+  +--------------------+  +-----------------------------+  |
|  |   Landing Page     |  |   Login & Auth     |  |    Farmer Dashboard         |  |
|  |        (/)         |  |     (/login)       |  |       (/dashboard)          |  |
|  +--------------------+  +--------------------+  +-----------------------------+  |
|                                                                                   |
|  +--------------------+  +--------------------+  +-----------------------------+  |
|  |     Farm Setup     |  |    Simulator       |  |    Scenarios Comparison     |  |
|  |       (/farm)      |  |   (/simulator)     |  |        (/scenarios)         |  |
|  +--------------------+  +--------------------+  +-----------------------------+  |
|                                                                                   |
|  +--------------------+  +--------------------+  +-----------------------------+  |
|  |  Financial & Yield |  |   Decision Table   |  |   Ask HarvestIQ Assistant   |  |
|  |    (/analytics)    |  |  (/decision-table) |  |        (/assistant)         |  |
|  +--------------------+  +--------------------+  +-----------------------------+  |
+------------------------------------------+----------------------------------------+
                                           | HTTP REST (Port 8000)
                                           v
+-----------------------------------------------------------------------------------+
|                              FASTAPI BACKEND SERVICE                              |
|                                                                                   |
|  +--------------------+  +--------------------+  +-----------------------------+  |
|  | Open-Meteo Weather |  | Hybrid FAO AquaCrop|  |    1,000-Run Monte Carlo    |  |
|  |   Climate Norms    |  |  + XGBoost Model   |  |     Stochastic Engine       |  |
|  +--------------------+  +--------------------+  +-----------------------------+  |
|                                                                                   |
|  +--------------------+  +--------------------+  +-----------------------------+  |
|  |   SHAP Factor      |  |  Multi-Scenario    |  |   Multilingual Farmer RAG   |  |
|  |   Attribution      |  |  Recommendation    |  |      Chat Assistant         |  |
|  +--------------------+  +--------------------+  +-----------------------------+  |
+-----------------------------------------------------------------------------------+
```

---

## 📡 API Endpoint Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Service health check |
| `GET` | `/api/crops` | List of supported crops with MSP benchmarks |
| `POST` | `/api/weather/fetch` | Geocoding & Open-Meteo climate normal retrieval |
| `POST` | `/api/simulate/oss` | Single scenario physics + Monte Carlo run |
| `POST` | `/api/compare` | Multi-scenario comparison & winner recommendation |
| `POST` | `/api/farms` | Create / update farmer profile |
| `GET` | `/api/farms` | Fetch farmer profile by ID |
| `GET` | `/api/scenarios` | Fetch saved comparison scenarios |
| `GET` | `/api/analytics` | Fetch summary analytics and water savings |
| `POST` | `/api/chat` | Multilingual agronomic AI assistant |

---

## 🔐 Authentication & Session Flow
1. **Firebase Authentication**: User clicks `Sign in with Google` or `Demo Login`.
2. **Session Persistence**: Stored securely via Firebase token and local state provider in `frontend/src/context/AuthContext.tsx`.
3. **Route Protection**: `frontend/src/components/AppLayout.tsx` ensures only authenticated users can access `/dashboard`, `/farm`, `/simulator`, `/scenarios`, `/analytics`, `/decision-table`, and `/assistant`.
