# 🌾 HarvestIQ — AI-Powered Agricultural Decision Intelligence

HarvestIQ is a farmer-first agricultural decision-support platform designed to help farmers simulate uncertain weather, evaluate input cost risks, compare farming strategies, and choose resilient methods before committing capital.

---

## 🚀 Key Features

- **Farmer-First UX**: Clean, intuitive interface answering three essential questions: *What happened? Why? What should I do?*
- **Firebase Google Authentication**: Secure Google OAuth login and persistent session state with instant Demo login mode.
- **Unified Persistent Navigation**: Centralized sidebar navigating across Dashboard, Farm Setup, Simulator, Scenarios, Analytics, Decision Table, and AI Assistant.
- **Dedicated Farm Profile Setup**: Geocoding location input, automatic Open-Meteo weather fetch, and visual 3×3 soil texture cards.
- **What-If Scenario Simulator**: Side-by-side strategy controls for rainfall deficits, fertilizer rates, selling prices, and irrigation regimes.
- **Biophysical & Biophysical Engine**: Hybrid FAO AquaCrop $K_y$ water adequacy formulas and XGBoost ML yield prediction.
- **1,000-Run Monte Carlo Risk Analysis**: Realistic stochastic simulation generating P10/P50/P90 floors and downside loss probabilities.
- **Multilingual Voice AI Advisor**: 0-dependency native Web Speech API voice input and Text-to-Speech audio in **English, हिन्दी (Hindi), ਪੰਜਾਬੀ (Punjabi), తెలుగు (Telugu), and मराठी (Marathi)**.

---

## 📂 Project Structure

```
HarvestIQ/
├── backend/
│   ├── data/             # Open-Meteo climate & MSP databases
│   ├── ml/               # AquaCrop physical adequacy & XGBoost models
│   ├── simulation/       # Monte Carlo 1,000-run stochastic engine
│   ├── main.py           # FastAPI service
│   ├── test_api.py       # Automated backend test suite
│   └── requirements.txt  # Python pip dependencies
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx           # Landing page with auth CTAs
│   │   │   ├── login/page.tsx     # Google OAuth & Demo login
│   │   │   ├── dashboard/page.tsx # Farmer overview & health KPIs
│   │   │   ├── farm/page.tsx      # Step-by-step farm setup
│   │   │   ├── simulator/page.tsx # What-if simulator
│   │   │   ├── scenarios/page.tsx # Strategy scenario comparison
│   │   │   ├── analytics/page.tsx # Financial & yield charts
│   │   │   ├── decision-table/    # Side-by-side audit table & CSV export
│   │   │   ├── assistant/         # Dedicated Ask HarvestIQ voice assistant
│   │   │   └── settings/          # Farmer profile & unit preferences
│   │   ├── components/            # AppSidebar, AppLayout, HarvestIQLogo, Chatbot
│   │   ├── context/               # AuthContext (Firebase provider)
│   │   └── lib/                   # firebase.ts client
│   └── package.json
├── docs/
│   ├── ARCHITECTURE.md            # System design & API reference
│   └── OPEN_SOURCE_INTEGRATIONS.md# Open-source evaluation guide
├── index.html                     # Standalone root landing page
├── simulator.html                 # Standalone root simulator
└── README.md
```

---

## ⚡ Quick Start Guide

### 1. Run the Python Backend
```powershell
# In project root
python -m backend.main
```
The FastAPI server will start on `http://localhost:8000`. Test endpoints at `http://localhost:8000/docs`.

### 2. Run the Next.js Frontend
```powershell
cd frontend
npm install
npm run dev
```
Open `http://localhost:3000` in your web browser.

---

## 🧪 Testing

To run the automated backend test suite:
```powershell
python backend/test_api.py
```

---

## 📄 License
MIT License.
