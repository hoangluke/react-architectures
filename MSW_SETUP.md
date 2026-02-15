# MSW Setup Guide

## Understanding the Error

If you see this error:
```
Failed to register a ServiceWorker... The script has an unsupported MIME type ('text/html').
```

This means MSW cannot find the `mockServiceWorker.js` file in the public directory.

## Solution

MSW requires a service worker file to be generated and placed in the `public/` directory.

### Step 1: Generate Service Worker

Run this command in each project directory:

```bash
# For Classic Architecture
cd classic-architecture
npx msw init public/ --save

# For Modular Architecture
cd modular-architecture
npx msw init public/ --save

# For FSD Architecture
cd fsd-architecture
npx msw init public/ --save
```

This will:
1. Create `public/mockServiceWorker.js`
2. Update `package.json` with MSW configuration

### Step 2: Verify Setup

After running the command, you should see:
- `public/mockServiceWorker.js` file created
- `package.json` updated with `msw.workerDirectory` configuration

### Step 3: Restart Dev Server

Restart your development server:

```bash
npm run dev
```

## Files Created

After setup, each project should have:

```
[project]/
├── public/
│   └── mockServiceWorker.js    # ✅ MSW service worker
├── src/
│   ├── mocks/
│   │   ├── handlers.ts         # API handlers
│   │   └── browser.ts          # MSW worker setup
│   └── main.tsx               # Enables MSW in dev
└── package.json                # Contains msw config
```

## Troubleshooting

### Error: Cannot find mockServiceWorker.js

**Solution:** Make sure you've run `npx msw init public/ --save` in the project directory.

### Error: Service worker registration failed

**Solution:** 
1. Clear browser cache
2. Hard refresh (Cmd+Shift+R / Ctrl+Shift+R)
3. Check browser console for specific errors

### MSW Not Working

**Check:**
1. ✅ `public/mockServiceWorker.js` exists
2. ✅ `src/mocks/handlers.ts` has handlers
3. ✅ `src/mocks/browser.ts` exports worker
4. ✅ `src/main.tsx` calls `worker.start()`
5. ✅ Running in development mode (`NODE_ENV=development`)

### Using Mock Server Instead

If MSW continues to have issues, use the standalone mock server:

If you are new to terminal workflows, see **[TERMINAL_GUIDE.md](./TERMINAL_GUIDE.md)**.

```bash
# Terminal 1
cd mock-server
npm start

# Terminal 2
cd classic-architecture  # or any project
npm run dev
```

The Vite proxy will automatically forward API calls to the mock server.

## MSW vs Mock Server

### MSW (Mock Service Worker)
- ✅ No separate server needed
- ✅ Works in browser
- ✅ Can be disabled easily
- ⚠️ Requires service worker file
- ⚠️ Browser must support service workers

### Mock Server (Express)
- ✅ Simple HTTP server
- ✅ Works with any browser
- ✅ Easy to debug
- ⚠️ Requires separate process
- ⚠️ Need to manage server lifecycle

Both options are configured and ready to use!

