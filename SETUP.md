# Setup Guide

This guide will help you set up and run each architecture example.

## Prerequisites

- **Node.js** 18+ (recommended: use [nvm](https://github.com/nvm-sh/nvm) or [fnm](https://github.com/Schniz/fnm))
- **npm** or **yarn** or **pnpm** package manager

## Terminal Basics (Read Once)

If you are new to command-line tools, this section explains exactly what to do.

- A **terminal** is a text-based app where you run commands.
- Each terminal window/tab runs one session. When docs say **"Terminal 1"** and **"Terminal 2"**, open two windows/tabs.
- Keep long-running commands (like `npm start` or `npm run dev`) running in their own terminal.

Useful commands in this repo:

- `cd <folder>`: move into a directory (example: `cd mock-server`)
- `npm install`: install dependencies
- `npm start`: start the mock server
- `npm run dev`: start a frontend development server
- `Ctrl + C`: stop a running process in that terminal

For a full beginner-friendly explanation, see **[TERMINAL_GUIDE.md](./TERMINAL_GUIDE.md)**.

## Quick Start

### With Mock API Server (Recommended)

**Step 1: Start Mock API Server**

```bash
cd mock-server
npm install
npm start
```

The mock API will run on `http://localhost:3001`

**Step 2: Start Frontend Project**

In a new terminal window/tab (keep the mock server running in Terminal 1):

```bash
cd classic-architecture  # or modular-architecture or fsd-architecture
npm install
npm run dev
```

The app will be available at `http://localhost:5173` and will automatically use the mock API!

### With MSW (Built-in Mocking)

**First-time setup:** Generate the MSW service worker file:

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

### 3. Build for Production

```bash
npm run build
```

### 4. Preview Production Build

```bash
npm run preview
```

## Running All Projects

You can run all three projects simultaneously in different terminal windows:

If "Terminal 1 / 2 / 3" terminology is unfamiliar, read **[TERMINAL_GUIDE.md](./TERMINAL_GUIDE.md)** first.

### Terminal 1 - Classic Architecture
```bash
cd classic-architecture
npm install
npm run dev
# Runs on http://localhost:5173
```

### Terminal 2 - Modular Architecture
```bash
cd modular-architecture
npm install
npm run dev
# Runs on http://localhost:5174 (if 5173 is taken)
```

### Terminal 3 - FSD Architecture
```bash
cd fsd-architecture
npm install
npm run dev
# Runs on http://localhost:5175 (if 5173-5174 are taken)
```

## Project Structure

### Classic Architecture
```
classic-architecture/
├── src/
│   ├── App.tsx
│   └── main.tsx
├── components/
├── pages/
├── services/
├── utils/
└── hooks/
```

### Modular Architecture
```
modular-architecture/
├── src/
│   ├── App.tsx
│   └── main.tsx
├── modules/
│   ├── search/
│   ├── filters/
│   └── booking/
├── pages/
└── shared/
```

### FSD Architecture
```
fsd-architecture/
├── src/
│   └── main.tsx
├── app/
├── pages/
├── widgets/
├── features/
├── entities/
└── shared/
```

## Available Scripts

Each project includes the following npm scripts:

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port. You can also specify a port:

```bash
npm run dev -- --port 3000
```

### TypeScript Errors

If you see TypeScript errors, make sure:
1. All dependencies are installed (`npm install`)
2. Node modules are up to date
3. TypeScript version matches the project requirements

### Module Resolution Issues

If imports aren't resolving:
1. Check that file paths are correct
2. Verify `tsconfig.json` includes the correct directories
3. Restart your IDE/editor

## Development Tips

1. **Hot Module Replacement (HMR)**: Changes are reflected instantly in the browser
2. **TypeScript**: All projects use strict TypeScript for type safety
3. **ESLint**: Code quality is enforced via ESLint
4. **React Router**: All projects use React Router for navigation

## Mock API

Two mock API options are available:

### Option 1: Standalone Mock Server (Recommended)

A standalone Express server is available in `mock-server/`:

```bash
cd mock-server
npm install
npm start
```

All frontend projects are configured with Vite proxy to use this server automatically.

### Option 2: MSW (Mock Service Worker)

MSW is already configured in all projects and will automatically intercept API calls in development mode.

See [MOCK_API.md](./MOCK_API.md) for detailed setup instructions.

### API Endpoints

The mock API provides all endpoints used by the projects:
- Flight search, booking, details
- User management
- Favorites
- Reviews
- Price alerts
- Booking history

See `mock-server/README.md` for the complete API documentation.

## Next Steps

1. Explore the code structure in each project
2. Compare how the same features are organized differently
3. Try modifying code to see how architecture affects changes
4. Read `ARCHITECTURE_COMPARISON.md` for detailed comparisons

