# Front-End Architecture Examples

This repository contains three complete examples of a Travel Booking App implemented using different front-end architectures:

1. **Classic Architecture** - Flat structure (components, pages, utils)
2. **Modular Architecture** - Module-based organization
3. **Feature-Sliced Design (FSD)** - Layered architecture with strict dependencies

## 🚀 Quick Start

If "Terminal 1", "Terminal 2", or command-line steps are new to you, read **[TERMINAL_GUIDE.md](./TERMINAL_GUIDE.md)** first.

### Option 1: With Mock API Server (Recommended)

**Terminal 1 - Start Mock API:**
```bash
cd mock-server
npm install
npm start
```

**Terminal 2 - Start Frontend:**
```bash
cd classic-architecture    # or modular-architecture or fsd-architecture
npm install
npm run dev
```

Visit `http://localhost:5173` to see the app running!

### Option 2: MSW (Built-in Mocking)

MSW is already configured in all projects. Just start the dev server:

```bash
cd classic-architecture    # or modular-architecture or fsd-architecture
npm install
npm run dev
```

MSW will automatically intercept API calls in development mode.

For detailed setup instructions, see [SETUP.md](./SETUP.md)  
For mock API options, see [MOCK_API.md](./MOCK_API.md)

## 📁 Structure

```
FE-Architectures/
├── classic-architecture/    # Classic (flat) architecture example
├── modular-architecture/    # Modular architecture example
├── fsd-architecture/        # Feature-Sliced Design example
├── mock-server/            # Standalone Express mock API server
├── SETUP.md                 # Detailed setup guide
├── MOCK_API.md             # Mock API setup guide
├── TERMINAL_GUIDE.md        # Terminal basics and workflow guide
└── ARCHITECTURE_COMPARISON.md  # Architecture comparison guide
```

## 🎯 Purpose

These examples demonstrate the evolution of front-end architecture patterns, showing:
- How code organization improves maintainability
- How separation of concerns evolves
- How dependencies are managed differently in each approach
- Real-world implementation patterns for a Travel Booking App

## 🔍 Key Differences

### Classic Architecture
- Simple, flat folder structure
- Components tightly coupled
- Business logic mixed with UI
- Suitable for small projects/MVPs

### Modular Architecture
- Organized by feature modules
- Better separation of concerns
- Public APIs via index.ts
- Still has issues with shared folders growing

### Feature-Sliced Design (FSD)
- Strict layered architecture
- Clear separation: entities → features → widgets → pages
- Prevents cross-feature coupling
- Best for large, long-term projects

## 💻 Tech Stack

All projects use:
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Navigation
- **ESLint** - Code quality

## 📚 Features Demonstrated

Each example implements the same Travel Booking App functionality:
- ✈️ Flight search
- 🔍 Filtering flights
- 📝 Booking flow
- 💳 Checkout page

## 📖 Documentation

- **[SETUP.md](./SETUP.md)** - Complete setup and run instructions
- **[TERMINAL_GUIDE.md](./TERMINAL_GUIDE.md)** - Detailed terminal basics and multi-terminal workflow
- **[ARCHITECTURE_COMPARISON.md](./ARCHITECTURE_COMPARISON.md)** - Detailed architecture comparison with code examples

## 🎓 Learning Path

1. Start with **Classic Architecture** to see the baseline
2. Compare with **Modular Architecture** to see improvements
3. Explore **FSD Architecture** to see the most scalable approach
4. Read the comparison guide to understand trade-offs

## 🤝 Contributing

These are educational examples. Feel free to:
- Experiment with the code
- Try different patterns
- Compare approaches
- Use as reference for your projects

