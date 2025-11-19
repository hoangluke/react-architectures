# Classic Architecture Guide

Complete guide to organizing code in Classic (flat) architecture.

## Table of Contents

1. [Overview](#overview)
2. [Structure Explained](#structure-explained)
3. [What Goes in Each Folder](#what-goes-in-each-folder)
4. [Common Patterns](#common-patterns)
5. [Problems & Limitations](#problems--limitations)
6. [When to Use](#when-to-use)
7. [Best Practices](#best-practices)

---

## Overview

Classic Architecture is a simple, flat folder structure that organizes code by **file type** rather than by feature or business domain. It's the most straightforward approach but becomes harder to maintain as projects grow.

### Classic Structure

```
classic-architecture/
├── components/          # All UI components
├── pages/              # Page components
├── hooks/               # Custom React hooks
├── services/            # API calls and services
├── utils/               # Utility functions
├── types/               # TypeScript types
└── styles/              # Global styles
```

**Characteristics:**

- Simple, familiar structure
- Easy to start with
- No strict rules
- Can become messy as it grows

---

## Structure Explained

### 1. `components/` - UI Components

**Purpose**: All reusable UI components in one place.

**What goes here:**

- React components
- Component-specific styles
- Any UI-related code

**Example Structure:**

```
components/
├── SearchBar.tsx
├── SearchBar.css
├── FlightCard.tsx
├── FlightCard.css
├── Filters.tsx
├── Filters.css
└── ...
```

**Example: `components/SearchBar.tsx`**

```typescript
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchFlights } from "../services/flightService";
import "./SearchBar.css";

export const SearchBar = () => {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Business logic mixed with UI
  const handleSearch = async () => {
    setLoading(true);
    try {
      const results = await searchFlights({ origin, destination });
      navigate("/results", { state: { flights: results } });
    } catch (error) {
      console.error("Search failed:", error);
      alert("Search failed. Please try again.");
    } finally {
      setLoading(false);
    }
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
      <button onClick={handleSearch} disabled={loading}>
        {loading ? "Searching..." : "Search Flights"}
      </button>
    </div>
  );
};
```

**✅ DO:**

- Put all reusable components here
- Keep component and its styles together
- Make components as reusable as possible

**❌ DON'T:**

- Mix business logic with UI (but it often happens)
- Create deeply nested component folders
- Put page-specific components here (use `pages/`)

---

### 2. `pages/` - Page Components

**Purpose**: Top-level page components for routes.

**What goes here:**

- Page components (one per route)
- Page-specific components that aren't reusable
- Page-level data fetching

**Example Structure:**

```
pages/
├── HomePage.tsx
├── HomePage.css
├── ResultsPage.tsx
├── ResultsPage.css
└── ...
```

**Example: `pages/ResultsPage.tsx`**

```typescript
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FlightCard } from "../components/FlightCard";
import { Filters } from "../components/Filters";
import { searchFlights } from "../services/flightService";

export const ResultsPage = () => {
  const location = useLocation();
  const [flights, setFlights] = useState([]);
  const [filteredFlights, setFilteredFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  // Data fetching logic in page component
  useEffect(() => {
    const searchParams = location.state;
    if (searchParams?.flights) {
      setFlights(searchParams.flights);
      setFilteredFlights(searchParams.flights);
    } else {
      const params = new URLSearchParams(location.search);
      searchFlights({
        origin: params.get("origin") || "",
        destination: params.get("destination") || "",
        date: params.get("date") || "",
      })
        .then(setFlights)
        .then(setFilteredFlights);
    }
    setLoading(false);
  }, [location]);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="results-page">
      <Filters flights={flights} onFilterChange={setFilteredFlights} />
      <div className="flight-list">
        {filteredFlights.map((flight) => (
          <FlightCard key={flight.id} flight={flight} />
        ))}
      </div>
    </div>
  );
};
```

**✅ DO:**

- One component per route
- Compose components from `components/`
- Handle page-level state

**❌ DON'T:**

- Put reusable components here
- Mix too much business logic (but it often happens)

---

### 3. `hooks/` - Custom Hooks

**Purpose**: Reusable React hooks with logic.

**What goes here:**

- Custom hooks that extract logic from components
- Hooks that manage state or side effects
- Reusable hook patterns

**Example Structure:**

```
hooks/
├── useBooking.ts
├── useSearch.ts
├── useFilters.ts
└── ...
```

**Example: `hooks/useBooking.ts`**

```typescript
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { bookFlight as bookFlightApi } from "../services/flightService";

// Custom hook - but booking logic scattered across components
export const useBooking = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const bookFlight = async (flightId: string) => {
    setLoading(true);
    try {
      const booking = await bookFlightApi(flightId);
      navigate("/checkout", { state: { booking } });
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return { bookFlight, loading };
};
```

**✅ DO:**

- Extract reusable logic into hooks
- Keep hooks focused on one concern
- Return clear interfaces

**❌ DON'T:**

- Put component-specific logic here
- Mix multiple concerns in one hook
- Put API calls directly (use `services/`)

---

### 4. `services/` - API Services

**Purpose**: API calls and external service integrations.

**What goes here:**

- API functions
- Service integrations
- Data fetching logic

**Example Structure:**

```
services/
├── flightService.ts
├── userService.ts
├── bookingService.ts
└── ...
```

**Example: `services/flightService.ts`**

```typescript
// API service - mixed with business logic
export const searchFlights = async (params: {
  origin: string;
  destination: string;
  date: string;
}) => {
  const response = await fetch("/api/flights/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });

  if (!response.ok) {
    throw new Error("Failed to search flights");
  }

  return response.json();
};

export const bookFlight = async (flightId: string) => {
  const response = await fetch(`/api/flights/${flightId}/book`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Failed to book flight");
  }

  return response.json();
};

export const getFlightById = async (id: string) => {
  const response = await fetch(`/api/flights/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch flight");
  }

  return response.json();
};
```

**✅ DO:**

- Group related API calls together
- Handle errors consistently
- Return typed responses

**❌ DON'T:**

- Mix business logic with API calls
- Put UI logic here
- Create too many small service files

---

### 5. `utils/` - Utility Functions

**Purpose**: Pure utility functions and helpers.

**What goes here:**

- Formatters (dates, prices, etc.)
- Validators
- Pure helper functions
- Data transformation utilities

**Example Structure:**

```
utils/
├── formatters.ts
├── filters.ts
├── validators.ts
└── ...
```

**Example: `utils/formatters.ts`**

```typescript
export const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`;
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString();
};
```

**Example: `utils/filters.ts`**

```typescript
// Utility function - used in multiple places, but logic scattered
export const filterFlights = (
  flights: any[],
  filters: {
    priceRange: number[];
    airline: string;
    sortBy: string;
  }
) => {
  let filtered = [...flights];

  // Price filtering
  filtered = filtered.filter(
    (flight) =>
      flight.price >= filters.priceRange[0] &&
      flight.price <= filters.priceRange[1]
  );

  // Airline filtering
  if (filters.airline) {
    filtered = filtered.filter((flight) => flight.airline === filters.airline);
  }

  // Sorting logic duplicated
  if (filters.sortBy === "price") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (filters.sortBy === "duration") {
    filtered.sort((a, b) => a.duration - b.duration);
  }

  return filtered;
};
```

**✅ DO:**

- Keep functions pure (no side effects)
- Make functions reusable
- Document complex logic

**❌ DON'T:**

- Put business logic here (but it often happens)
- Mix UI-specific utilities
- Create dependencies between utils

---

### 6. `types/` - Type Definitions

**Purpose**: TypeScript type definitions.

**What goes here:**

- Interfaces
- Types
- Enums
- Type utilities

**Example Structure:**

```
types/
├── index.ts
└── ...
```

**Example: `types/index.ts`**

```typescript
export interface Flight {
  id: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  airline: string;
  price: number;
  duration: number;
}

export interface Booking {
  id: string;
  flightId: string;
  userId: string;
  status: "pending" | "confirmed" | "cancelled";
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}
```

**✅ DO:**

- Keep types organized
- Export from central location
- Use descriptive names

**❌ DON'T:**

- Mix types with implementation
- Create circular dependencies

---

## What Goes in Each Folder

### Summary Table

| Folder        | Purpose                | Contains                             |
| ------------- | ---------------------- | ------------------------------------ |
| `components/` | Reusable UI components | React components, component styles   |
| `pages/`      | Page components        | Route components, page-specific code |
| `hooks/`      | Custom React hooks     | Logic hooks, state management hooks  |
| `services/`   | API calls              | API functions, service integrations  |
| `utils/`      | Utility functions      | Formatters, validators, helpers      |
| `types/`      | TypeScript types       | Interfaces, types, enums             |

---

## Common Patterns

### Pattern 1: Component with Mixed Logic

**Problem**: Business logic mixed with UI in components.

```typescript
// components/SearchBar.tsx
export const SearchBar = () => {
  const [origin, setOrigin] = useState("");
  const navigate = useNavigate();

  // Business logic in component
  const handleSearch = async () => {
    const results = await searchFlights({ origin });
    navigate("/results", { state: { flights: results } });
  };

  return <input ... />;
};
```

**Better**: Extract to hook.

```typescript
// hooks/useSearch.ts
export const useSearch = () => {
  const navigate = useNavigate();
  const performSearch = async (params) => {
    const results = await searchFlights(params);
    navigate("/results", { state: { flights: results } });
  };
  return { performSearch };
};

// components/SearchBar.tsx
export const SearchBar = () => {
  const { performSearch } = useSearch();
  // UI only
};
```

---

### Pattern 2: Scattered Logic

**Problem**: Same logic duplicated in multiple places.

```typescript
// components/Filters.tsx - has filter logic
const filtered = filterFlights(flights, options);

// pages/ResultsPage.tsx - also has filter logic
const filtered = filterFlights(flights, options);

// utils/filters.ts - filter function
export const filterFlights = (...) => { ... };
```

**Better**: Centralize in one place (but still scattered in Classic).

---

### Pattern 3: Tight Coupling

**Problem**: Components directly importing from each other.

```typescript
// components/FlightCard.tsx
import { FavoriteButton } from "./FavoriteButton";
import { PriceAlert } from "./PriceAlert";
import { useBooking } from "../hooks/useBooking";

// Tight coupling - hard to change
```

**Better**: Use composition, but coupling still exists.

---

## Problems & Limitations

### 1. **"God Folders"**

As the project grows:

- `components/` becomes huge (50+ components)
- `services/` becomes hard to navigate
- `utils/` grows without clear organization

**Example:**

```
components/
├── SearchBar.tsx
├── FlightCard.tsx
├── Filters.tsx
├── UserProfile.tsx
├── FavoriteButton.tsx
├── FlightReviews.tsx
├── PriceAlert.tsx
├── BookingHistory.tsx
├── BookingForm.tsx
├── PaymentForm.tsx
├── ReviewForm.tsx
├── ... (50+ more files)
```

**Problem**: Hard to find what you need!

---

### 2. **Scattered Logic**

Related code is spread across folders:

```
Search functionality:
├── components/SearchBar.tsx (UI + some logic)
├── hooks/useSearch.ts (some logic)
├── services/flightService.ts (API call)
└── pages/ResultsPage.tsx (data fetching)

Favorite functionality:
├── components/FavoriteButton.tsx (UI + logic)
├── services/favoriteService.ts (API calls)
└── hooks/useFavorites.ts (some logic)
```

**Problem**: Hard to understand complete feature!

---

### 3. **Mixed Concerns**

Components contain business logic, UI, and side effects:

```typescript
// components/FlightCard.tsx
export const FlightCard = ({ flight }) => {
  // State management
  const [favorited, setFavorited] = useState(false);

  // Business logic
  const handleFavorite = async () => {
    await addFavorite(flight.id);
    setFavorited(true);
  };

  // UI rendering
  return <div>...</div>;
};
```

**Problem**: Hard to test, hard to reuse!

---

### 4. **Tight Coupling**

Components depend on each other directly:

```typescript
// components/FlightCard.tsx
import { FavoriteButton } from "./FavoriteButton";
import { PriceAlert } from "./PriceAlert";
import { BookingFlow } from "./BookingFlow";

// If FavoriteButton changes, FlightCard breaks
```

**Problem**: Changes cascade through components!

---

### 5. **No Clear Boundaries**

Hard to know where code belongs:

- Is filter logic a component, hook, or util?
- Should API calls be in services or hooks?
- Where does business logic go?

**Problem**: Inconsistent organization!

---

## When to Use Classic Architecture

### ✅ Good For:

- **Small projects** (1-5 pages, <20 components)
- **MVPs and prototypes** (quick iteration)
- **Learning projects** (simple structure)
- **Small teams** (1-2 developers)
- **Short-term projects** (not long-term maintenance)

### ❌ Not Good For:

- **Large projects** (many features, many components)
- **Long-term projects** (needs to scale)
- **Large teams** (hard to coordinate)
- **Complex applications** (hard to maintain)

---

## Best Practices

### 1. **Extract Logic to Hooks**

```typescript
// ❌ BAD - Logic in component
export const SearchBar = () => {
  const [loading, setLoading] = useState(false);
  const handleSearch = async () => {
    setLoading(true);
    // ... complex logic
    setLoading(false);
  };
};

// ✅ GOOD - Logic in hook
export const useSearch = () => {
  // ... logic here
};

export const SearchBar = () => {
  const { performSearch, loading } = useSearch();
  // UI only
};
```

---

### 2. **Group Related Services**

```typescript
// ✅ GOOD - Group related API calls
// services/flightService.ts
export const searchFlights = async (...) => { ... };
export const getFlightById = async (...) => { ... };
export const bookFlight = async (...) => { ... };
```

---

### 3. **Keep Components Focused**

```typescript
// ❌ BAD - Component does too much
export const FlightCard = ({ flight }) => {
  // Favorites logic
  // Booking logic
  // Price alert logic
  // Review logic
  // ... everything!
};

// ✅ GOOD - Component focused on display
export const FlightCard = ({ flight }) => {
  return <div>{/* Display flight */}</div>;
};
```

---

### 4. **Use Consistent Naming**

```typescript
// ✅ GOOD - Consistent naming
components/
├── SearchBar.tsx
├── FlightCard.tsx
├── UserProfile.tsx

hooks/
├── useSearch.ts
├── useBooking.ts
├── useUser.ts

services/
├── flightService.ts
├── bookingService.ts
├── userService.ts
```

---

### 5. **Document Complex Logic**

```typescript
// ✅ GOOD - Documented complex logic
/**
 * Filters flights based on price range, airline, and sort preference.
 *
 * @param flights - Array of flights to filter
 * @param filters - Filter options (priceRange, airline, sortBy)
 * @returns Filtered and sorted array of flights
 */
export const filterFlights = (flights, filters) => {
  // ... implementation
};
```

---

## Migration Path

When Classic becomes too messy, consider migrating to:

1. **Modular Architecture** - Group by features/modules
2. **FSD Architecture** - Strict layered structure

**Signs you need to migrate:**

- Hard to find components
- Logic duplicated in multiple places
- Components tightly coupled
- `components/` folder has 50+ files
- Team members don't know where code lives

---

## Summary

### Classic Architecture Characteristics

**Structure:**

- Flat folder organization
- Grouped by file type
- Simple and familiar

**Strengths:**

- ✅ Easy to start
- ✅ No learning curve
- ✅ Quick for small projects

**Weaknesses:**

- ❌ Becomes messy as it grows
- ❌ Logic scattered
- ❌ Tight coupling
- ❌ Hard to maintain

**Use When:**

- Small projects
- MVPs/prototypes
- Learning projects
- Small teams

**Avoid When:**

- Large projects
- Long-term maintenance
- Large teams
- Complex applications

---

**Remember**: Classic architecture is fine for small projects, but consider migrating as your project grows!
