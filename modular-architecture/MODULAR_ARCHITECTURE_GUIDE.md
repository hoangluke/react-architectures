# Modular Architecture Guide

Complete guide to organizing code in Modular architecture.

## Table of Contents

1. [Overview](#overview)
2. [Structure Explained](#structure-explained)
3. [What Goes in Each Folder](#what-goes-in-each-folder)
4. [Module Structure](#module-structure)
5. [Public APIs](#public-apis)
6. [Dependency Rules](#dependency-rules)
7. [Best Practices](#best-practices)
8. [Problems & Limitations](#problems--limitations)

---

## Overview

Modular Architecture organizes code by **feature modules** rather than file types. Each module encapsulates related functionality with clear boundaries and public APIs.

### Modular Structure

```
modular-architecture/
├── modules/             # Feature modules
│   ├── search/
│   ├── filters/
│   ├── booking/
│   └── ...
├── pages/              # Page-level composition
├── components/          # Shared components
├── shared/             # Shared utilities, types, services
└── ui/                 # Basic UI primitives (optional)
```

**Characteristics:**
- Organized by features/modules
- Clear boundaries between modules
- Public APIs via `index.ts`
- Better than Classic, but still has issues

---

## Structure Explained

### 1. `modules/` - Feature Modules

**Purpose**: Self-contained feature modules with their own logic and UI.

**What goes here:**
- Complete feature implementations
- Module-specific business logic
- Module-specific UI components
- Module public API

**Example Structure:**
```
modules/
├── search/
│   ├── index.ts              # Public API
│   ├── model/
│   │   ├── useSearch.ts     # Business logic
│   │   └── types.ts         # Module types
│   └── ui/
│       └── SearchBar.tsx     # UI component
├── filters/
│   ├── index.ts
│   ├── model/
│   │   └── useFilters.ts
│   └── ui/
│       └── Filters.tsx
└── booking/
    ├── index.ts
    ├── model/
    │   └── useBooking.ts
    └── ui/
        └── BookingFlow.tsx
```

**Key Principle**: Each module should be **self-contained** and expose a **public API**.

---

### 2. `pages/` - Page Components

**Purpose**: Page-level composition that uses modules.

**What goes here:**
- Page components
- Page-level data coordination
- Composition of modules

**Example: `pages/ResultsPage.tsx`**
```typescript
import { FlightCard } from "../components/FlightCard";
import { Filters } from "../modules/filters";
import { searchFlights } from "../shared/services/flightService";

// Page composes modules - cleaner than Classic
export const ResultsPage = () => {
  const [flights, setFlights] = useState([]);
  
  return (
    <div>
      <Filters flights={flights} onFilterChange={setFilteredFlights} />
      <FlightList flights={filteredFlights} />
    </div>
  );
};
```

**✅ DO:**
- Compose modules
- Keep pages thin
- Coordinate page-level data

**❌ DON'T:**
- Put business logic here (use modules)
- Create reusable UI blocks (use components/widgets)

---

### 3. `components/` - Shared Components

**Purpose**: Components shared across multiple modules.

**What goes here:**
- Reusable UI components
- Components used by multiple modules
- Generic components

**Example: `components/FlightCard.tsx`**
```typescript
import { BookingFlow } from "../modules/booking";
import { formatPrice } from "../shared/utils/formatters";

// Component uses modules via public APIs
export const FlightCard = ({ flight }) => {
  return (
    <div>
      <div>{flight.origin} → {flight.destination}</div>
      <div>{formatPrice(flight.price)}</div>
      <BookingFlow flight={flight} />
    </div>
  );
};
```

**✅ DO:**
- Put truly shared components here
- Use modules via public APIs

**❌ DON'T:**
- Put module-specific components here
- Create "God folder" of components

---

### 4. `shared/` - Shared Code

**Purpose**: Code shared across multiple modules.

**What goes here:**
- Shared services (API calls)
- Shared utilities
- Shared types
- Shared constants

**Example Structure:**
```
shared/
├── services/
│   ├── flightService.ts
│   ├── userService.ts
│   └── ...
├── utils/
│   ├── formatters.ts
│   ├── filters.ts
│   └── ...
└── types/
    └── index.ts
```

**⚠️ Warning**: `shared/` can become another "God folder" - use carefully!

---

## Module Structure

### Standard Module Layout

Each module follows this structure:

```
modules/[module-name]/
├── index.ts              # Public API - exports only what's needed
├── model/                # Business logic
│   ├── use[Feature].ts   # Custom hooks
│   ├── types.ts          # Module types
│   └── [logic].ts        # Pure functions
└── ui/                   # UI components
    ├── [Component].tsx
    └── [Component].css
```

---

### Module Example: `modules/search/`

**`modules/search/index.ts`** - Public API
```typescript
// Public API - only expose what's needed
export { SearchBar } from "./ui/SearchBar";
export { useSearch } from "./model/useSearch";
export type { SearchParams } from "./model/types";
```

**`modules/search/model/types.ts`** - Types
```typescript
export interface SearchParams {
  origin: string;
  destination: string;
  date: string;
}

export interface SearchResult {
  flights: any[];
  total: number;
}
```

**`modules/search/model/useSearch.ts`** - Business Logic
```typescript
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchFlights } from "../../../shared/services/flightService";
import type { SearchParams } from "./types";

// Business logic separated from UI
export const useSearch = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const performSearch = async (params: SearchParams) => {
    setLoading(true);
    try {
      const flights = await searchFlights(params);
      navigate("/results", { state: { flights } });
    } catch (error) {
      console.error("Search failed:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { performSearch, loading };
};
```

**`modules/search/ui/SearchBar.tsx`** - UI Component
```typescript
import { useState } from "react";
import { useSearch } from "../model/useSearch";
import "./SearchBar.css";

// UI component - logic extracted to hook
export const SearchBar = () => {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const { performSearch, loading } = useSearch();

  const handleSearch = () => {
    performSearch({ origin, destination, date });
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="From"
        value={origin}
        onChange={(e) => setOrigin(e.target.value)}
      />
      <input
        type="text"
        placeholder="To"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button onClick={handleSearch} disabled={loading}>
        {loading ? "Searching..." : "Search Flights"}
      </button>
    </div>
  );
};
```

---

## Public APIs

### Why Public APIs Matter

Each module should expose a **public API** via `index.ts` that:
- Hides internal implementation
- Provides clear interface
- Makes refactoring easier
- Prevents tight coupling

### ✅ Good Public API

```typescript
// modules/search/index.ts
export { SearchBar } from "./ui/SearchBar";
export { useSearch } from "./model/useSearch";
export type { SearchParams } from "./model/types";

// Don't export internal files directly!
```

### ❌ Bad Public API

```typescript
// ❌ BAD - Exposing internal structure
export * from "./ui/SearchBar";
export * from "./model/useSearch";
export * from "./model/types";
export * from "./model/utils"; // Internal - shouldn't export!
```

---

## What Goes in Each Folder

### `model/` Folder

**Purpose**: Business logic separated from UI.

**✅ DO Put in `model/`:**
- Custom hooks with business logic
- Type definitions
- Pure functions implementing business rules
- State management logic
- Data transformation functions
- Validation logic

**❌ DON'T Put in `model/`:**
- React components (JSX) → goes in `ui/`
- CSS/styling → goes with UI components
- API calls → goes in `shared/services/`

**Example: `modules/filters/model/useFilters.ts`**
```typescript
import { useState, useMemo } from "react";
import { filterFlights } from "../../../shared/utils/filters";
import type { FilterOptions } from "./types";
import type { Flight } from "../../../shared/types";

// Filter logic encapsulated in module
export const useFilters = (flights: Flight[]) => {
  const [options, setOptions] = useState<FilterOptions>({
    priceRange: [0, 1000],
    airline: "",
    sortBy: "price",
  });

  const filteredFlights = useMemo(() => {
    return filterFlights(flights, options);
  }, [flights, options]);

  return {
    filteredFlights,
    filterOptions: options,
    setFilterOptions: setOptions,
  };
};
```

---

### `ui/` Folder

**Purpose**: UI components and presentation.

**✅ DO Put in `ui/`:**
- React components (JSX)
- Component-specific styles
- Presentation logic
- Event handlers that call model hooks

**❌ DON'T Put in `ui/`:**
- Business logic → goes in `model/`
- API calls → goes in `shared/services/`
- Complex state management → goes in `model/`

**Example: `modules/filters/ui/Filters.tsx`**
```typescript
import { useEffect } from "react";
import { useFilters } from "../model/useFilters";
import type { Flight } from "../../../shared/types";
import "./Filters.css";

interface FiltersProps {
  flights: Flight[];
  onFilterChange: (filtered: Flight[]) => void;
}

// UI component using module logic
export const Filters = ({ flights, onFilterChange }: FiltersProps) => {
  const { filteredFlights, filterOptions, setFilterOptions } = useFilters(
    flights
  );

  useEffect(() => {
    onFilterChange(filteredFlights);
  }, [filteredFlights, onFilterChange]);

  return (
    <div className="filters">
      {/* UI rendering */}
    </div>
  );
};
```

---

## Dependency Rules

### Module Dependencies

**Rule**: Modules should NOT depend on each other directly.

```typescript
// ❌ WRONG - Module depending on another module
// modules/booking/model/useBooking.ts
import { useSearch } from "../../search/model/useSearch"; // WRONG!

// ✅ CORRECT - Use shared services/types instead
import { searchFlights } from "../../../shared/services/flightService";
```

### What Modules Can Import

**✅ Modules CAN import from:**
- `shared/` - Shared utilities, services, types
- Other modules via public APIs (carefully!)
- React and external libraries

**❌ Modules SHOULD NOT import from:**
- Other modules' internal files (`model/`, `ui/`)
- Pages
- Components (unless truly shared)

---

## Best Practices

### 1. **Single Responsibility Modules**

Each module should do ONE thing:

```typescript
// ✅ GOOD - Single responsibility
modules/search/        // Only search functionality
modules/filters/       // Only filtering functionality
modules/booking/       // Only booking functionality

// ❌ BAD - Multiple responsibilities
modules/flight-actions/  // Does search, filter, book, favorite - TOO MUCH!
```

---

### 2. **Encapsulate Internal Logic**

Keep internal implementation hidden:

```typescript
// ✅ GOOD - Internal logic hidden
// modules/search/model/utils.ts (internal, not exported)
const validateSearchParams = (params) => { ... };

// modules/search/index.ts (public API)
export { SearchBar } from "./ui/SearchBar";
// validateSearchParams is NOT exported - internal only!
```

---

### 3. **Use Shared Services**

Don't duplicate API calls:

```typescript
// ✅ GOOD - Use shared service
import { searchFlights } from "../../../shared/services/flightService";

// ❌ BAD - Duplicate API call in module
const searchFlights = async () => {
  const response = await fetch("/api/flights/search");
  // Duplicated!
};
```

---

### 4. **Keep Pages Thin**

Pages should compose modules, not contain logic:

```typescript
// ✅ GOOD - Page composes modules
export const ResultsPage = () => {
  return (
    <div>
      <Filters />
      <FlightList />
    </div>
  );
};

// ❌ BAD - Page with complex logic
export const ResultsPage = () => {
  const [filters, setFilters] = useState({});
  const [flights, setFlights] = useState([]);
  // Too much logic - move to modules!
};
```

---

### 5. **Avoid Module Coupling**

Modules should be independent:

```typescript
// ❌ BAD - Modules coupled
// modules/booking/model/useBooking.ts
import { useSearch } from "../../search/model/useSearch";

// ✅ GOOD - Modules independent
// modules/booking/model/useBooking.ts
import { flightApi } from "../../../shared/services/flightService";
```

---

## Problems & Limitations

### 1. **Modules Can Still Couple**

Even with public APIs, modules can depend on each other:

```typescript
// modules/booking/model/useBooking.ts
import { SearchBar } from "../../search"; // Module dependency!

// Problem: Changes to search module affect booking module
```

**Solution**: Use shared services/types instead.

---

### 2. **Shared Folder Grows**

`shared/` can become another "God folder":

```
shared/
├── services/
│   ├── flightService.ts
│   ├── userService.ts
│   ├── bookingService.ts
│   ├── favoriteService.ts
│   ├── reviewService.ts
│   └── ... (20+ more files)
├── utils/
│   ├── formatters.ts
│   ├── filters.ts
│   ├── validators.ts
│   └── ... (10+ more files)
└── types/
    └── index.ts (100+ types)
```

**Problem**: Hard to know what's truly shared vs module-specific!

---

### 3. **Boundaries Can Blur**

Hard to decide:
- Is this a module or a component?
- Should this go in `shared/` or module?
- Is this module-specific or shared?

**Problem**: Inconsistent organization!

---

### 4. **No Strict Dependency Rules**

Unlike FSD, there are no strict rules preventing:
- Modules depending on each other
- Components depending on modules
- Shared depending on modules

**Problem**: Can create circular dependencies!

---

## When to Use Modular Architecture

### ✅ Good For:

- **Mid-size projects** (5-15 pages, 20-50 components)
- **Medium teams** (3-8 developers)
- **Medium-term projects** (1-2 years)
- **Need better organization** than Classic

### ❌ Consider FSD Instead For:

- **Large projects** (many features, many modules)
- **Large teams** (10+ developers)
- **Long-term projects** (3+ years)
- **Need strict boundaries**

---

## Migration Path

### From Classic to Modular

1. **Identify features** in Classic codebase
2. **Group related code** into modules
3. **Extract logic** to `model/` folders
4. **Create public APIs** via `index.ts`
5. **Move shared code** to `shared/`

### To FSD

When Modular becomes limiting:
1. **Introduce layers** (entities, features, widgets, pages)
2. **Strict dependency rules** (downward only)
3. **Separate entities** from features
4. **Create widgets** for composite blocks

---

## Summary

### Modular Architecture Characteristics

**Structure:**
- Organized by feature modules
- `model/` and `ui/` separation
- Public APIs via `index.ts`

**Strengths:**
- ✅ Better organization than Classic
- ✅ Clear module boundaries
- ✅ Logic separated from UI
- ✅ More maintainable

**Weaknesses:**
- ❌ Modules can still couple
- ❌ Shared folder grows
- ❌ Boundaries can blur
- ❌ No strict dependency rules

**Use When:**
- Mid-size projects
- Medium teams
- Need better organization
- Medium-term projects

**Consider FSD When:**
- Large projects
- Large teams
- Need strict boundaries
- Long-term maintenance

---

**Remember**: Modular is a good middle ground, but FSD provides stricter boundaries for large projects!

