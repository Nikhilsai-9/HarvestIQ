# Open-Source Integrations & Architecture Guide

This document outlines the evaluated and integrated open-source repositories, libraries, and external services utilized in **HarvestIQ**.

---

## 1. Agricultural & Biophysical Simulation
- **Repository**: [aquacropos/aquacrop](https://github.com/aquacropos/aquacrop)
  - **Purpose**: FAO standard water-driven crop yield simulation equations ($K_y$ yield response factor to water deficits).
  - **Integration**: `backend/ml/yield_model.py` utilizes official FAO crop response factors ($K_y$) to calculate moisture-limited biomass and yield penalization under deficit irrigation regimes.
- **Repository**: [ajwdewit/pcse](https://github.com/ajwdewit/pcse)
  - **Purpose**: European Commission standard WOFOST crop growth and thermal suitability models.
  - **Integration**: Temperature response curves and thermal unit models used in yield estimation.

---

## 2. Machine Learning & Explainable AI (XAI)
- **Repository**: [dmlc/xgboost](https://github.com/dmlc/xgboost)
  - **Purpose**: Gradient boosting on tabular agro-climatic datasets for non-linear multi-factor yield forecasting.
  - **Integration**: `backend/ml/yield_model.py` and `backend/ml/train_model.py`.
- **Repository**: [shap/shap](https://github.com/shap/shap)
  - **Purpose**: TreeExplainer game-theoretic factor attribution to explain why a recommendation was generated.
  - **Integration**: Generates plain-language factor ranking (Irrigation impact, Rainfall impact, Nutrient impact, Temperature impact).

---

## 3. Climate & Weather Data
- **Service / API**: [open-meteo/open-meteo](https://github.com/open-meteo/open-meteo)
  - **Purpose**: 80-year climate normal reanalysis and 7-day agro-meteorological forecasts.
  - **Integration**: `backend/data/weather_api.py` queries `geocoding-api.open-meteo.com` and `api.open-meteo.com` with robust local fallback caches.

---

## 4. Multilingual Farmer Voice Assistant
- **Standard**: Browser **W3C Web Speech API** (`webkitSpeechRecognition` & `SpeechSynthesis`) + [FredrikOseberg/react-chatbot-kit](https://github.com/FredrikOseberg/react-chatbot-kit) architecture.
  - **Purpose**: 0-dependency native speech recognition and audio playback in 5 Indian languages (English, Hindi, Punjabi, Telugu, Marathi).
  - **Integration**: `frontend/src/components/HarvestChatbot.tsx` and `backend/main.py` (`/api/chat` RAG endpoint grounded in user farm profile and simulation state).

---

## 5. Visual Analytics & Charts
- **Library**: [recharts/recharts](https://github.com/recharts/recharts) & Chart.js
  - **Purpose**: Declarative responsive chart components for Monte Carlo profit distribution histograms, cost donuts, and scenario comparisons.
  - **Integration**: `frontend/src/app/simulator/page.tsx` and `frontend/src/app/analytics/page.tsx`.

---

## 6. Authentication & User Identity
- **Service**: **Firebase Authentication** (`firebase/auth`)
  - **Purpose**: Google OAuth Popup login, token persistence, and authenticated user identity.
  - **Integration**: `frontend/src/lib/firebase.ts` and `frontend/src/context/AuthContext.tsx`.
