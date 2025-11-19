# Architecture Comparison Guide

## Overview

This document provides a quick reference for comparing the three architecture examples in this repository.

## Classic Architecture

### Structure
```
classic-architecture/
├── components/          # All components mixed together
├── pages/              # Page components
├── utils/              # Helper functions
├── hooks/              # Custom hooks
└── services/           # API calls
```

### Key Characteristics
- **Flat organization**: Everything in top-level folders
- **Tight coupling**: Components directly import from each other
- **Mixed concerns**: Business logic in UI components
- **Example**: `SearchBar.tsx` contains search logic, navigation, and UI

### Problems Demonstrated
- Filter logic duplicated in `Filters.tsx` and `utils/filters.ts`
- Search logic mixed with UI in `SearchBar.tsx`
- Booking logic scattered across `FlightCard.tsx` and `hooks/useBooking.ts`
- Hard to find related code
- Components depend on each other directly

## Modular Architecture

### Structure
```
modular-architecture/
├── pages/              # Page-level composition
├── modules/            # Feature modules
│   ├── search/
│   │   ├── index.ts   # Public API
│   │   ├── model/      # Business logic
│   │   └── ui/         # UI components
│   ├── filters/
│   └── booking/
├── components/         # Shared components
└── shared/             # Utilities, types, services
```

### Key Characteristics
- **Module-based**: Features grouped into modules
- **Public APIs**: Each module exports via `index.ts`
- **Separation**: Logic separated from UI (model/ui folders)
- **Example**: `modules/search/` contains all search-related code

### Improvements Over Classic
- Search logic isolated in `modules/search/model/useSearch.ts`
- Filter logic encapsulated in `modules/filters/model/useFilters.ts`
- Booking logic in `modules/booking/model/useBooking.ts`
- Clearer boundaries between features

### Remaining Issues
- Modules can still depend on each other
- `shared/` folder can grow into another "God folder"
- Boundaries can blur on large projects

## Feature-Sliced Design (FSD)

### Structure
```
fsd-architecture/
├── app/                # Global config, routing
├── pages/              # Page-level composition
│   ├── home/
│   ├── results/
│   └── checkout/
├── widgets/            # Composite UI blocks
│   ├── search-section/
│   └── flight-list/
├── features/           # Business capabilities
│   ├── search-bar/
│   ├── flight-filters/
│   └── booking-flow/
├── entities/           # Domain models
│   ├── flight/
│   └── booking/
└── shared/             # Generic UI, utilities
    ├── ui/             # Button, Input, Select
    └── lib/            # Formatters, etc.
```

### Key Characteristics
- **Strict layering**: Pages → Widgets → Features → Entities → Shared
- **Downward dependencies only**: Each layer can only use layers below
- **Feature isolation**: Features are independent and reusable
- **Domain modeling**: Entities represent business concepts

### FSD Layers Explained

1. **app/** - Global application setup
   - Routing configuration
   - Providers (theme, auth, etc.)

2. **pages/** - Top-level page composition
   - `HomePage` composes `SearchSection` widget
   - `ResultsPage` composes `FlightFilters` feature and `FlightList` widget

3. **widgets/** - Composite UI blocks
   - `SearchSection` combines `SearchBar` feature
   - `FlightList` combines `FlightCard` entity and `BookingFlow` feature

4. **features/** - Business capabilities
   - `search-bar` - Search functionality
   - `flight-filters` - Filtering logic
   - `booking-flow` - Booking process

5. **entities/** - Domain models
   - `flight` - Flight data model, API, UI component
   - `booking` - Booking data model and API

6. **shared/** - Generic, reusable code
   - `ui/` - Basic UI components (Button, Input, Select)
   - `lib/` - Utility functions (formatters)

### Benefits
- **Clear structure**: Easy to find code by business purpose
- **Prevents coupling**: Features can't accidentally depend on each other
- **Scalable**: Works for large teams and long-term projects
- **Maintainable**: Changes are isolated to specific layers/features

## Code Examples Comparison

### Search Functionality

**Classic:**
```tsx
// components/SearchBar.tsx - Everything in one file
export const SearchBar = () => {
  const [origin, setOrigin] = useState('');
  // ... state management
  const handleSearch = async () => {
    // Business logic here
    const results = await searchFlights({ origin, destination, date });
    navigate('/results', { state: { flights: results } });
  };
  // ... UI rendering
};
```

**Modular:**
```tsx
// modules/search/ui/SearchBar.tsx - UI only
export const SearchBar = () => {
  const { performSearch, loading } = useSearch();
  // ... UI rendering
};

// modules/search/model/useSearch.ts - Logic separated
export const useSearch = () => {
  const performSearch = async (params) => {
    const flights = await searchFlights(params);
    navigate('/results', { state: { flights } });
  };
};
```

**FSD:**
```tsx
// features/search-bar/ui/search-bar.tsx - Feature UI
export const SearchBar = () => {
  const { searchFlights, isLoading } = useSearchFlights();
  // Uses shared/ui components
};

// features/search-bar/model/use-search-flights.ts - Feature logic
export const useSearchFlights = () => {
  // Uses entities/flight API
  const flights = await flightApi.search(params);
};

// entities/flight/api/flight-api.ts - Entity API
export const flightApi = {
  search: async (params) => { /* ... */ }
};
```

## When to Use Each

### Classic Architecture
- ✅ Small MVP or prototype
- ✅ 1-2 developers
- ✅ Short-term project
- ✅ Learning/template project

### Modular Architecture
- ✅ Mid-size product
- ✅ 3-8 developers
- ✅ Medium-term project
- ✅ Need better organization than classic

### Feature-Sliced Design
- ✅ Medium to large applications
- ✅ 5-50+ developers
- ✅ Long-term project
- ✅ Need strict boundaries and scalability

## Migration Path

1. **Start with Classic** for MVP
2. **Refactor to Modular** as team grows
3. **Migrate to FSD** for long-term projects:
   - Apply FSD to new features first
   - Gradually move modules into features/entities
   - Create boundaries step-by-step
   - Stabilize shared layer over time

