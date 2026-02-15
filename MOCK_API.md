# Mock API Setup

Since these are front-end examples without a backend, the API calls will fail. Here are options to handle this:

## 🚀 Quick Start (Recommended)

If you are unfamiliar with terminal commands, see **[TERMINAL_GUIDE.md](./TERMINAL_GUIDE.md)**.

**Option 1: Use the Standalone Mock Server** (Easiest - No Setup Required)

1. Start the mock server:
```bash
cd mock-server
npm install
npm start
```

2. Start any frontend project:
```bash
cd classic-architecture  # or modular-architecture or fsd-architecture
npm install
npm run dev
```

The Vite proxy is already configured to forward `/api` requests to `http://localhost:3001`!

**Option 2: Use MSW (Mock Service Worker)** (Requires Initial Setup)

**First-time setup:** Generate the service worker file:
```bash
cd classic-architecture  # or modular-architecture or fsd-architecture
npx msw init public/ --save
```

Then start the dev server:
```bash
npm install
npm run dev
```

MSW will automatically intercept API calls in development mode.

**Note:** If you see MSW errors, see [MSW_SETUP.md](./MSW_SETUP.md) for troubleshooting.

---

## Option 1: Mock Service Worker (MSW) - Already Set Up! ✅

MSW is already configured in all three projects. Just install dependencies and run:

```bash
cd classic-architecture  # or modular-architecture or fsd-architecture
npm install
npm run dev
```

MSW handlers are located in `src/mocks/handlers.ts` and automatically enabled in development.

**Files already created:**
- `src/mocks/handlers.ts` - API handlers
- `src/mocks/browser.ts` - MSW worker setup
- `src/main.tsx` - Auto-enables MSW in development

**To customize:** Edit `src/mocks/handlers.ts` in any project.

---

## Option 2: Standalone Express Mock Server - Recommended for Presentation

A standalone mock server is available in `mock-server/` directory.

**Start the server:**
```bash
cd mock-server
npm install
npm start
```

Server runs on `http://localhost:3001`

**All frontend projects are configured** with Vite proxy to use this server automatically!

**API Endpoints Available:**
- `POST /api/flights/search` - Search flights
- `GET /api/flights/:id` - Get flight by ID
- `POST /api/flights/:id/book` - Book flight
- `GET /api/user` - Get current user
- `PUT /api/user/:id` - Update user
- `POST /api/favorites` - Add favorite
- `DELETE /api/favorites/:flightId` - Remove favorite
- `GET /api/favorites/check` - Check if favorited
- `GET /api/reviews` - Get reviews
- `POST /api/reviews` - Create review
- `POST /api/price-alerts` - Create price alert
- `GET /api/bookings` - Get bookings

See `mock-server/README.md` for full documentation.

---

## Option 3: Manual MSW Setup (If needed)

If you need to set up MSW manually, here's how:

Create `src/mocks/handlers.ts`:

```typescript
import { http, HttpResponse } from 'msw'

export const handlers = [
  http.post('/api/flights/search', () => {
    return HttpResponse.json([
      {
        id: '1',
        origin: 'NYC',
        destination: 'LAX',
        departureTime: '10:00',
        arrivalTime: '13:00',
        airline: 'Delta',
        price: 299,
        duration: 180,
      },
      {
        id: '2',
        origin: 'NYC',
        destination: 'LAX',
        departureTime: '14:00',
        arrivalTime: '17:00',
        airline: 'United',
        price: 349,
        duration: 180,
      },
    ])
  }),

  http.post('/api/flights/:id/book', () => {
    return HttpResponse.json({
      id: 'booking-1',
      flightId: '1',
      userId: 'user-1',
      status: 'pending',
    })
  }),
]
```

Create `src/mocks/browser.ts`:

```typescript
import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

export const worker = setupWorker(...handlers)
```

Update `src/main.tsx`:

```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from './App'
import './index.css'

async function enableMocking() {
  if (process.env.NODE_ENV !== 'development') {
    return
  }

  const { worker } = await import('./mocks/browser')
  return worker.start()
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
})
```

## Option 4: Simple Express Mock Server (Alternative)

If you want to create your own Express server, see `mock-server/server.js` as a reference.

The standalone mock server (`mock-server/`) is already set up and ready to use!

```javascript
const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

const flights = [
  {
    id: '1',
    origin: 'NYC',
    destination: 'LAX',
    departureTime: '10:00',
    arrivalTime: '13:00',
    airline: 'Delta',
    price: 299,
    duration: 180,
  },
  // ... more flights
]

app.post('/api/flights/search', (req, res) => {
  res.json(flights)
})

app.post('/api/flights/:id/book', (req, res) => {
  res.json({
    id: 'booking-1',
    flightId: req.params.id,
    userId: 'user-1',
    status: 'pending',
  })
})

app.listen(3001, () => {
  console.log('Mock API server running on http://localhost:3001')
})
```

Update API calls to use `http://localhost:3001` as base URL.

## Option 5: Use Browser DevTools

For quick testing, you can use browser DevTools Network tab to mock responses:
1. Open DevTools → Network tab
2. Right-click on failed request
3. Select "Override content"
4. Create mock response

## Option 6: Comment Out API Calls

For presentation purposes, you can temporarily comment out API calls and use mock data directly in components.

## Recommended Setup

### For Development
**Use MSW (Option 1)** - Already configured in all projects:
- ✅ No separate server needed
- ✅ Works seamlessly with existing code
- ✅ Easy to enable/disable
- ✅ Realistic API simulation
- ✅ Already set up!

### For Presentation/Demo
**Use Standalone Mock Server (Option 2)**:
- ✅ Can run independently
- ✅ Shows API endpoints clearly
- ✅ Easy to demonstrate
- ✅ All projects can use it via proxy

### Quick Start Commands

Open two terminal windows/tabs and keep Terminal 1 running while using Terminal 2.

**Terminal 1 - Mock Server:**
```bash
cd mock-server
npm install && npm start
```

**Terminal 2 - Frontend (any project):**
```bash
cd classic-architecture  # or modular-architecture or fsd-architecture
npm install && npm run dev
```

That's it! The frontend will automatically use the mock API.

