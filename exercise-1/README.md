# Coding Exercise: Smart Inspection Planner

## Overview

**Duration**: 25 minutes  
**Stack**: React + TypeScript (frontend) | NestJS + TypeScript (backend)

---

## Scenario

You're working on a QC inspection planning tool. Planners want to group nearby factory inspections together so one inspector can visit multiple factories in the same area on the same day — reducing travel time.

The codebase is **90% complete**. Your job is to finish the remaining functionality.

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Setup

```bash
# Terminal 1 - Start Backend
cd backend
npm install
npm run start:dev
# Runs on http://localhost:3000

# Terminal 2 - Start Frontend
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

Open http://localhost:5173 in your browser.

---

## Your Tasks

### Task 1: Backend - Complete the Scheduling Function

**File**: `backend/src/planner/scheduler.service.ts`

Find the `findAvailableDate()` function. It needs to be completed.

**Requirements:**
- Find a valid date within the booking's allowed range (`startDate` to `endDate`)
- Skip weekends (Saturday = 6, Sunday = 0)
- Check that the inspector has capacity on that date (max 2 inspections/day)

---

### Task 2: Frontend - Complete the Display

**File**: `frontend/src/components/PlanCard.tsx`

Complete the booking list to show product name and quantity for each factory.

---

## How to Test Your Work

1. Click "Generate Plan" on the main page
2. You should see booking groups organized by location and date
3. Each group should have an inspector and date assigned (if possible)
4. Verify the booking details show product and quantity
5. Groups that cannot be scheduled should appear with warning styling

---

## Rules

✅ **Any tools allowed**  
✅ **Ask clarifying questions** if something is unclear  

⚠️ **Please think aloud** - Explain your reasoning as you work  
⚠️ **Test your changes** - Make sure things actually work  

---

## Project Structure

```
exercise-1/
├── backend/
│   └── src/
│       ├── planner/
│       │   └── scheduler.service.ts   ← Your main backend work
│       ├── booking-requests/          (provided, don't modify)
│       └── inspectors/                (provided, don't modify)
│
└── frontend/
    └── src/
        ├── components/
        │   ├── PlanCard.tsx           ← Your frontend work
        │   └── PlanView.tsx           (provided)
        ├── services/api.ts            (provided)
        └── App.tsx                    (provided)
```

---

## API Reference (for reference only)

```
GET  /booking-requests     - List all bookings
POST /planner/generate     - Generate grouped plan
     Body: { bookingIds: string[] }
POST /planner/confirm      - Confirm and apply plan
     Body: { groups: InspectionGroup[] }
```

---

Good luck! 🚀

