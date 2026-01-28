# Aegis-Omega (AO) System

**Version:** 2026.1.0  
**Target User:** 32yo INTJ, Applied Mathematician, Quant Trader

A unified AI OS that bridges physical health, cognitive research, and relationship management. Functions as an "Executive Agent" utilizing Gemini 3 Pro.

## Tech Stack

- **AI**: Gemini 3 Pro (via Google Antigravity SDK)
- **Frontend**: React + TypeScript + Tailwind CSS (Dark Mode, High Density)
- **Backend**: Firebase (Auth, Firestore, Cloud Functions)
- **Charts**: Recharts (for health/trading trends)

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Required environment variables:
- `VITE_FIREBASE_API_KEY`: Firebase API key
- `VITE_FIREBASE_AUTH_DOMAIN`: Firebase auth domain
- `VITE_FIREBASE_PROJECT_ID`: Firebase project ID
- `VITE_FIREBASE_STORAGE_BUCKET`: Firebase storage bucket
- `VITE_FIREBASE_MESSAGING_SENDER_ID`: Firebase messaging sender ID
- `VITE_FIREBASE_APP_ID`: Firebase app ID
- `VITE_GEMINI_API_KEY`: Google Gemini API key (for Antigravity Agent)

### 3. Development

```bash
npm run dev
```

### 4. Build

```bash
npm run build
```

## Architecture

### Core Modules

1. **Metabolic** (The Bio-Engine)
   - Weight target: 50kg
   - Half Marathon: Sub-2h (Dec 2026)
   - Required pace: 10.55 km/h (5'41"/km)

2. **Chronos** (The Work-Life Governor)
   - Quantitative Trading (EU Gas/Power)
   - Network Sociology research
   - Lyre Harp practice

3. **Synergy** (The Relationship Layer)
   - Shared Mapbox integration
   - Friday Protocol (Cheat Day at 18:00)

4. **Nexus** (The Brain)
   - Socratic dialogue for research
   - LaTeX support for trading formulas
   - Music theory for Lyre Harp

## Project Structure

```
src/
├── config/
│   ├── firebase.ts          # Firebase initialization
│   └── antigravity.ts       # Antigravity Agent (Gemini 3 Pro)
├── contexts/
│   └── UserContext.tsx      # User identity & profile context
├── modules/
│   └── Metabolic/
│       ├── MetabolicDashboard.tsx
│       └── index.ts
├── types/
│   └── user.ts              # User profile types
└── utils/
    └── metabolic.ts         # Metabolic calculations
```

## Mathematical Model

Half Marathon Pace Calculation:

$$v_{required} = \frac{21.0975\text{ km}}{2\text{ h}} \approx 10.55\text{ km/h} \text{ (5'41"/km)}$$

## License

Private project for personal use.
