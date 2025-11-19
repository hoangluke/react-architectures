# Feature-Sliced Design (FSD) Architecture Guide

Complete guide to organizing code in Feature-Sliced Design architecture.

## Table of Contents

1. [Overview](#overview)
2. [Layers Explained](#layers-explained)
3. [What Goes in Each Folder](#what-goes-in-each-folder)
4. [Dependency Rules](#dependency-rules)
5. [Naming Conventions](#naming-conventions)
6. [Best Practices](#best-practices)

---

## Overview

Feature-Sliced Design (FSD) is a methodology for organizing frontend code into **layers** and **slices** (features). Each layer has a specific purpose and strict rules about what can depend on what.

### FSD Layers (Top to Bottom)

```
app/          # Global app configuration
pages/        # Page-level composition
widgets/      # Composite UI blocks
features/     # Business capabilities
entities/     # Domain models
shared/       # Generic, reusable code
```

**Rule**: Each layer can ONLY import from layers BELOW it.

---

## Layers Explained

### 1. `app/` - Application Layer

**Purpose**: Global application setup and configuration.

**What goes here:**

- Router configuration
- Global providers (theme, auth, store)
- App initialization
- Error boundaries
- Global styles

**Example Structure:**

```
app/
├── providers/
│   ├── router.tsx
│   ├── theme-provider.tsx
│   └── auth-provider.tsx
├── styles/
│   └── global.css
└── index.tsx
```

**Example: `app/providers/router.tsx`**

```typescript
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HomePage } from "../../pages/home";
import { ResultsPage } from "../../pages/results";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/results" element={<ResultsPage />} />
      </Routes>
    </BrowserRouter>
  );
};
```

**✅ DO:**

- Global configuration
- App-wide providers
- Router setup

**❌ DON'T:**

- Business logic
- Feature-specific code
- UI components (use pages/widgets instead)

---

### 2. `pages/` - Pages Layer

**Purpose**: Top-level page composition. Pages compose widgets and features.

**What goes here:**

- Page components (one per route)
- Page-specific layout
- Page-level data fetching coordination

**Example Structure:**

```
pages/
├── home/
│   ├── ui/
│   │   └── home-page.tsx
│   └── index.ts
├── results/
│   ├── ui/
│   │   └── results-page.tsx
│   └── index.ts
└── profile/
    ├── ui/
    │   └── profile-page.tsx
    └── index.ts
```

**Example: `pages/results/ui/results-page.tsx`**

```typescript
import { FlightFilters } from "../../../features/flight-filters";
import { FlightList } from "../../../widgets/flight-list";
import { flightApi } from "../../../entities/flight";

export const ResultsPage = () => {
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    flightApi.search(params).then(setFlights);
  }, []);

  return (
    <div>
      <FlightFilters />
      <FlightList flights={flights} />
    </div>
  );
};
```

**✅ DO:**

- Compose widgets and features
- Coordinate page-level data
- Handle routing state

**❌ DON'T:**

- Complex business logic (move to features)
- Reusable UI blocks (move to widgets)
- Domain models (move to entities)

---

### 3. `widgets/` - Widgets Layer

**Purpose**: Composite UI blocks that combine multiple features and entities.

**What goes here:**

- Complex UI components that combine features
- Sections of pages that can be reused
- Composite blocks with multiple responsibilities

**Example Structure:**

```
widgets/
├── search-section/
│   ├── ui/
│   │   └── search-section.tsx
│   └── index.ts
├── flight-list/
│   ├── ui/
│   │   └── flight-list.tsx
│   └── index.ts
└── reviews-section/
    ├── ui/
    │   └── reviews-section.tsx
    └── index.ts
```

**Example: `widgets/flight-card-with-actions/ui/flight-card-with-actions.tsx`**

```typescript
import { FlightCard } from "../../../entities/flight";
import { ToggleFavorite } from "../../../features/toggle-favorite";
import { BookingFlow } from "../../../features/booking-flow";
import { CreatePriceAlert } from "../../../features/create-price-alert";

// Widget: Combines entity + multiple features
export const FlightCardWithActions = ({ flight, userId }) => {
  return (
    <div>
      <FlightCard flight={flight} />
      <ToggleFavorite flightId={flight.id} userId={userId} />
      <BookingFlow flightId={flight.id} />
      <CreatePriceAlert flight={flight} userId={userId} />
    </div>
  );
};
```

**✅ DO:**

- Combine multiple features/entities
- Create reusable composite blocks
- Handle complex UI compositions

**❌ DON'T:**

- Business logic (move to features)
- Simple UI components (move to shared/ui)
- Domain models (move to entities)

---

### 4. `features/` - Features Layer

**Purpose**: Business capabilities - specific user actions or functionality.

**What goes here:**

- User-facing features (search, filter, book, favorite)
- Business logic hooks
- Feature-specific UI components
- Feature state management

**Example Structure:**

```
features/
├── search-bar/
│   ├── index.ts
│   ├── model/
│   │   └── use-search-flights.ts
│   └── ui/
│       └── search-bar.tsx
├── toggle-favorite/
│   ├── index.ts
│   ├── model/
│   │   └── use-toggle-favorite.ts
│   └── ui/
│       └── toggle-favorite.tsx
└── booking-flow/
    ├── index.ts
    ├── model/
    │   └── use-create-booking.ts
    └── ui/
        └── booking-flow.tsx
```

**Example: `features/toggle-favorite/model/use-toggle-favorite.ts`**

```typescript
import { favoriteApi } from "../../../entities/favorite";

export const useToggleFavorite = (flightId: string, userId: string) => {
  const [isFavorited, setIsFavorited] = useState(false);

  const toggle = async () => {
    if (isFavorited) {
      await favoriteApi.remove(flightId, userId);
    } else {
      await favoriteApi.create(flightId, userId);
    }
    setIsFavorited(!isFavorited);
  };

  return { isFavorited, toggle };
};
```

**✅ DO:**

- Single responsibility features
- Business logic in `model/`
- UI components in `ui/`
- Public API via `index.ts`

**❌ DON'T:**

- Depend on other features
- Domain models (use entities)
- Generic UI (use shared/ui)
- API calls (use entities/api)

---

### 5. `entities/` - Entities Layer

**Purpose**: Domain models - business entities and their data operations.

**What goes here:**

- Domain models (Flight, User, Booking, etc.)
- Entity APIs (data fetching)
- Entity UI components (if entity-specific)
- Entity types and interfaces

**Example Structure:**

```
entities/
├── flight/
│   ├── index.ts
│   ├── model/
│   │   └── types.ts
│   ├── api/
│   │   └── flight-api.ts
│   └── ui/
│       └── flight-card/
│           └── index.tsx
├── user/
│   ├── index.ts
│   ├── model/
│   │   └── types.ts
│   └── api/
│       └── user-api.ts
└── booking/
    ├── index.ts
    ├── model/
    │   └── types.ts
    └── api/
        └── booking-api.ts
```

**Example: `entities/flight/api/flight-api.ts`**

```typescript
import type { Flight } from "../model/types";

export const flightApi = {
  search: async (params: {
    origin: string;
    destination: string;
    date: string;
  }): Promise<Flight[]> => {
    const response = await fetch("/api/flights/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });
    if (!response.ok) throw new Error("Failed to search flights");
    return response.json();
  },

  getById: async (id: string): Promise<Flight> => {
    const response = await fetch(`/api/flights/${id}`);
    if (!response.ok) throw new Error("Failed to fetch flight");
    return response.json();
  },
};
```

**✅ DO:**

- Domain models and types
- API calls for the entity
- Entity-specific UI components
- Data operations

**❌ DON'T:**

- Business logic (move to features)
- Feature-specific code
- Generic utilities (move to shared)

---

### 6. `shared/` - Shared Layer

**Purpose**: Generic, reusable code used across the application.

**What goes here:**

- Generic UI components (Button, Input, Select)
- Utility functions (formatters, validators)
- Constants
- Types used everywhere
- Hooks used everywhere

**Example Structure:**

```
shared/
├── ui/
│   ├── button/
│   │   ├── index.tsx
│   │   └── button.css
│   ├── input/
│   │   └── index.tsx
│   └── index.ts
├── lib/
│   ├── formatters.ts
│   ├── validators.ts
│   └── index.ts
└── config/
    └── constants.ts
```

**Example: `shared/ui/button/index.tsx`**

```typescript
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

export const Button = ({ children, onClick, disabled }: ButtonProps) => {
  return (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};
```

**✅ DO:**

- Generic, reusable components
- Utility functions
- Constants
- Shared types

**❌ DON'T:**

- Business logic
- Feature-specific code
- Domain models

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
- Business calculations

**❌ DON'T Put in `model/`:**

- React components (JSX) → goes in `ui/`
- CSS/styling → goes with UI components
- Direct DOM manipulation → goes in `ui/`
- API calls (in FSD) → goes in `entities/api/`

**Example: `features/search-bar/model/use-search-flights.ts`**

```typescript
export const useSearchFlights = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const searchFlights = async (params: SearchParams) => {
    setIsLoading(true);
    try {
      const flights = await flightApi.search(params);
      navigate("/results", { state: { flights } });
    } finally {
      setIsLoading(false);
    }
  };

  return { searchFlights, isLoading };
};
```

---

### `ui/` Folder

**Purpose**: UI components and presentation logic.

**✅ DO Put in `ui/`:**

- React components (JSX)
- Component-specific styles
- Presentation logic
- Event handlers that call model hooks

**❌ DON'T Put in `ui/`:**

- Business logic → goes in `model/`
- API calls → goes in `entities/api/`
- Complex state management → goes in `model/`

**Example: `features/search-bar/ui/search-bar.tsx`**

```typescript
import { useSearchFlights } from "../model/use-search-flights";
import { Input } from "../../../shared/ui/input";
import { Button } from "../../../shared/ui/button";

export const SearchBar = () => {
  const { searchFlights, isLoading } = useSearchFlights();
  const [origin, setOrigin] = useState("");

  return (
    <div>
      <Input value={origin} onChange={(e) => setOrigin(e.target.value)} />
      <Button onClick={() => searchFlights({ origin })} disabled={isLoading}>
        Search
      </Button>
    </div>
  );
};
```

---

### `api/` Folder (in entities)

**Purpose**: API calls for domain entities.

**✅ DO Put in `api/`:**

- API functions for the entity
- Request/response handling
- Error handling for API calls

**❌ DON'T Put in `api/`:**

- Business logic → goes in `features/model/`
- UI components → goes in `ui/`
- Types → goes in `model/types.ts`

**Example: `entities/flight/api/flight-api.ts`**

```typescript
import type { Flight } from "../model/types";

export const flightApi = {
  search: async (params: SearchParams): Promise<Flight[]> => {
    const response = await fetch("/api/flights/search", {
      method: "POST",
      body: JSON.stringify(params),
    });
    if (!response.ok) throw new Error("Failed to search");
    return response.json();
  },
};
```

---

## Dependency Rules

### Strict Downward Dependencies

**Rule**: Each layer can ONLY import from layers BELOW it.

```
app/          → Can import from: pages, widgets, features, entities, shared
pages/        → Can import from: widgets, features, entities, shared
widgets/      → Can import from: features, entities, shared
features/     → Can import from: entities, shared
entities/     → Can import from: shared
shared/       → Cannot import from any other layer
```

### ✅ Correct Dependencies

```typescript
// ✅ Page importing from widgets
import { FlightList } from "../../../widgets/flight-list";

// ✅ Widget importing from features
import { ToggleFavorite } from "../../../features/toggle-favorite";

// ✅ Feature importing from entities
import { flightApi } from "../../../entities/flight";

// ✅ Entity importing from shared
import { formatPrice } from "../../../shared/lib/formatters";
```

### ❌ Wrong Dependencies

```typescript
// ❌ Feature importing from another feature
import { useSearch } from "../../../features/search-bar"; // WRONG!

// ❌ Entity importing from features
import { useBooking } from "../../../features/booking-flow"; // WRONG!

// ❌ Shared importing from entities
import { Flight } from "../../../entities/flight"; // WRONG!

// ❌ Widget importing from pages
import { ResultsPage } from "../../../pages/results"; // WRONG!
```

---

## Naming Conventions

### Files and Folders

- **Use kebab-case** for file and folder names
- Examples: `search-bar.tsx`, `use-search-flights.ts`, `flight-api.ts`

### Components

- **Use PascalCase** for component names
- Examples: `SearchBar`, `FlightCard`, `ToggleFavorite`

### Hooks

- **Start with `use`** for custom hooks
- Examples: `useSearchFlights`, `useToggleFavorite`, `useBooking`

### API Functions

- **Use camelCase** with descriptive names
- Examples: `flightApi.search()`, `userApi.get()`, `bookingApi.create()`

### Public APIs

- **Always have `index.ts`** that exports public API
- Only export what's needed from outside

---

## Best Practices

### 1. Single Responsibility

Each feature should do ONE thing:

- ✅ `toggle-favorite` - only toggles favorites
- ✅ `create-review` - only creates reviews
- ✅ `view-reviews` - only displays reviews
- ❌ `flight-actions` - does too many things (split it!)

### 2. Public APIs via `index.ts`

Always export through `index.ts`:

```typescript
// features/toggle-favorite/index.ts
export { ToggleFavorite } from "./ui/toggle-favorite";
export { useToggleFavorite } from "./model/use-toggle-favorite";
```

### 3. Keep Features Independent

Features should NOT depend on each other:

```typescript
// ❌ WRONG - Feature depending on another feature
import { useSearch } from "../../../features/search-bar";

// ✅ CORRECT - Use entities or shared instead
import { flightApi } from "../../../entities/flight";
```

### 4. Entities are Pure Domain Models

Entities should NOT contain business logic:

```typescript
// ❌ WRONG - Business logic in entity
export const flightApi = {
  search: async (params) => {
    // Complex filtering logic here - WRONG!
  },
};

// ✅ CORRECT - Entity only handles data
export const flightApi = {
  search: async (params) => {
    return fetch('/api/flights/search', { ... });
  },
};

// Business logic goes in features/model/
```

### 5. Widgets Compose, Don't Implement

Widgets should compose features/entities, not implement logic:

```typescript
// ✅ CORRECT - Widget composes features
export const FlightCardWithActions = ({ flight }) => {
  return (
    <div>
      <FlightCard flight={flight} />
      <ToggleFavorite flightId={flight.id} />
      <BookingFlow flightId={flight.id} />
    </div>
  );
};

// ❌ WRONG - Widget implementing logic
export const FlightCardWithActions = ({ flight }) => {
  const [favorited, setFavorited] = useState(false);
  // Logic should be in features!
};
```

### 6. Pages are Thin

Pages should only compose widgets/features:

```typescript
// ✅ CORRECT - Page composes widgets
export const ResultsPage = () => {
  return (
    <div>
      <FlightFilters />
      <FlightList flights={flights} />
    </div>
  );
};

// ❌ WRONG - Page with complex logic
export const ResultsPage = () => {
  const [filters, setFilters] = useState({});
  const [flights, setFlights] = useState([]);
  // Too much logic - move to features/widgets!
};
```

---

## Complete Example Structure

```
fsd-architecture/
├── app/
│   ├── providers/
│   │   └── router.tsx
│   └── index.tsx
├── pages/
│   ├── home/
│   │   ├── ui/
│   │   │   └── home-page.tsx
│   │   └── index.ts
│   └── results/
│       ├── ui/
│       │   └── results-page.tsx
│       └── index.ts
├── widgets/
│   ├── flight-list/
│   │   ├── ui/
│   │   │   └── flight-list.tsx
│   │   └── index.ts
│   └── search-section/
│       ├── ui/
│       │   └── search-section.tsx
│       └── index.ts
├── features/
│   ├── search-bar/
│   │   ├── index.ts
│   │   ├── model/
│   │   │   └── use-search-flights.ts
│   │   └── ui/
│   │       └── search-bar.tsx
│   └── toggle-favorite/
│       ├── index.ts
│       ├── model/
│       │   └── use-toggle-favorite.ts
│       └── ui/
│           └── toggle-favorite.tsx
├── entities/
│   ├── flight/
│   │   ├── index.ts
│   │   ├── model/
│   │   │   └── types.ts
│   │   ├── api/
│   │   │   └── flight-api.ts
│   │   └── ui/
│   │       └── flight-card/
│   │           └── index.tsx
│   └── user/
│       ├── index.ts
│       ├── model/
│       │   └── types.ts
│       └── api/
│           └── user-api.ts
└── shared/
    ├── ui/
    │   ├── button/
    │   │   └── index.tsx
    │   └── input/
    │       └── index.tsx
    └── lib/
        └── formatters.ts
```

---

## Summary

### Layer Responsibilities

| Layer       | Purpose               | Can Import From                     |
| ----------- | --------------------- | ----------------------------------- |
| `app/`      | Global config         | All below                           |
| `pages/`    | Page composition      | widgets, features, entities, shared |
| `widgets/`  | Composite blocks      | features, entities, shared          |
| `features/` | Business capabilities | entities, shared                    |
| `entities/` | Domain models         | shared                              |
| `shared/`   | Generic code          | Nothing                             |

### Folder Responsibilities

| Folder   | Purpose         | Contains                     |
| -------- | --------------- | ---------------------------- |
| `model/` | Business logic  | Hooks, types, pure functions |
| `ui/`    | Presentation    | React components, styles     |
| `api/`   | Data operations | API calls, request handling  |

### Key Rules

1. ✅ **Strict downward dependencies** - only import from below
2. ✅ **Single responsibility** - each feature does one thing
3. ✅ **Public APIs** - export via `index.ts`
4. ✅ **No cross-feature dependencies** - use entities/shared instead
5. ✅ **Thin pages** - pages only compose
6. ✅ **Pure entities** - entities only handle data

**Follow these guidelines for maintainable, scalable FSD architecture!**
