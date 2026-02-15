# Terminal Guide

This document explains what "terminal" means in this repository and how to use it correctly while following the setup instructions.

## What is a terminal?

A **terminal** is a text-based app where you run commands.

When you open a terminal window, it usually runs a **shell** (for example: `bash`, `zsh`, or PowerShell). The shell reads your commands, runs programs, and prints output.

In short:

- **Terminal** = the window/app you type into
- **Shell** = the command interpreter inside that window
- **Command** = the instruction you type (for example, `npm run dev`)

## Why terminals are used in this project

This repository contains multiple apps (frontend examples and a mock server). During development, you often run more than one process at the same time, for example:

1. Mock API server
2. Frontend dev server

Each long-running process should run in its own terminal window/tab so they do not block each other.

## How to open a terminal

Use whichever terminal app you prefer:

- **Linux**: Terminal app from your desktop environment
- **macOS**: Terminal.app or iTerm2
- **Windows**: Windows Terminal, PowerShell, Command Prompt, or WSL terminal

> Note: Command examples in this repo are written for Unix-style shells (`bash`/`zsh`). If you use PowerShell, most commands still work, but small syntax differences may exist.

## Basic commands used in the docs

### `cd <folder>`

Changes your current directory.

```bash
cd mock-server
```

### `npm install`

Installs project dependencies listed in `package.json`.

```bash
npm install
```

### `npm start`

Starts an app in "start" mode (used for the mock server in this repo).

```bash
npm start
```

### `npm run dev`

Starts a frontend development server (with hot reload).

```bash
npm run dev
```

### `npx msw init public/ --save`

Generates the MSW service worker file in `public/`.

```bash
npx msw init public/ --save
```

### `Ctrl + C`

Stops the currently running process in that terminal.

## Understanding "Terminal 1" and "Terminal 2"

When docs say:

- **Terminal 1**: run mock server
- **Terminal 2**: run frontend

it means:

1. Open first terminal window/tab and run server commands
2. Keep it running
3. Open a second terminal window/tab and run frontend commands

Example:

**Terminal 1**

```bash
cd mock-server
npm install
npm start
```

Expected result: server runs on `http://localhost:3001`.

**Terminal 2**

```bash
cd classic-architecture   # or modular-architecture or fsd-architecture
npm install
npm run dev
```

Expected result: frontend runs on `http://localhost:5173` (or next available port).

## Common mistakes and how to fix them

### 1) Running commands in the wrong folder

Symptom:

- `npm ERR!` about missing `package.json`
- "No such file or directory"

Fix:

- Verify your current directory before running commands.
- Use `cd` into the correct project folder first.

### 2) "command not found: npm" or Node version issues

Symptom:

- `npm: command not found`
- Node version too old

Fix:

- Install Node.js 18+.
- Reopen terminal after installation.

### 3) Port already in use

Symptom:

- Dev server cannot use default port

Fix:

- Stop old processes with `Ctrl + C`, or
- Run with a different port:

```bash
npm run dev -- --port 3000
```

### 4) Mock data/API not working

Symptom:

- Network/API errors in browser

Fix:

- Confirm mock server terminal is still running, or
- Confirm MSW setup steps were completed

## Recommended workflow

1. Open terminal at repository root
2. Start required backend/mock process in Terminal 1
3. Start frontend in Terminal 2
4. Keep both terminals open while developing
5. Use `Ctrl + C` to stop processes when done

This workflow matches all setup instructions in this repository.
