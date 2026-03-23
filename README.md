# EcoTrack — Smart Home Utility Dashboard

A real-data-backed energy and water monitoring dashboard for Indian households, built with React + Vite + TypeScript.

## Live Demo
Running at `http://localhost:8080` — accessible from any device on the same Wi-Fi at `http://192.168.0.166:8080`

---

## Features

| Page | What it shows |
|---|---|
| **Dashboard** | Today's kWh, water, bill, CO₂ · Budget bar · Hourly chart |
| **Energy Usage** | Hourly / Daily / Weekly / Monthly tabs with peak detection |
| **Water Usage** | Usage charts + ICMR water quality panel (pH, DO, BOD…) |
| **Bill Calculator** | Kerala KSEB slab billing engine with full cost breakdown |
| **Budget & Alerts** | Configurable budget + on-track / warning / exceeded alerts |
| **Power Breakdown** | Appliance-level donut chart (Fridge 41%, AC 28%…) |
| **Peak Insights** | 24-hour ranked bar chart + day/week peaks |
| **Carbon Footprint** | CO₂ tracker with real-world equivalencies |

---

## Datasets Used

| Dataset | Records | Source |
|---|---|---|
| `electricity_bill_dataset.csv` | 45,345 | Household electricity bills across Indian cities |
| `ICMR_data.xlsx` | 98 locations | River/lake water quality monitoring (ICMR) |
| `Min-water.csv` | 1,523 | Below-threshold field water samples |
| `Water_pond_tanks_max.csv` | 2,729 | Above-threshold field water samples |

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run the dev server
```bash
npm run dev
```
App opens at `http://localhost:8080`

### 3. Run tests
```bash
npm test
```

---

## Data Pipeline (Python)

To regenerate `src/data/mockData.ts` from datasets:

```bash
pip install -r requirements.txt
python process_dataset.py          # electricity data
python process_water_datasets.py   # ICMR + water quality data
```

### requirements.txt
```
openpyxl>=3.1.0
```

---

## Architecture

```
src/
├── data/mockData.ts    ← All dataset-derived constants (auto-generated)
├── lib/billing.ts      ← KSEB progressive slab billing engine
├── components/
│   ├── Layout.tsx      ← Page shell with sidebar + mobile bottom nav + theme toggle
│   ├── AppSidebar.tsx  ← Desktop collapsible sidebar
│   ├── BottomNav.tsx   ← Mobile bottom navigation bar
│   └── ErrorBoundary.tsx ← Global crash handler
└── pages/              ← 8 feature pages
```

---

## Mobile Access

Connect to the same Wi-Fi and open:
```
http://192.168.0.166:8080
```

**Add to Home Screen** on Android/iOS for a PWA-like experience with the EcoTrack icon.

---

## Tech Stack

React 18 · TypeScript · Vite 5 · Tailwind CSS · Recharts · Radix UI · next-themes · React Router v6
