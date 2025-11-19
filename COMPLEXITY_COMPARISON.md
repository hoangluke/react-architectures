# Complexity Comparison: How Architecture Scales

This document demonstrates how each architecture handles growing complexity with the same features.

## Features Added

All three architectures now include:
- ✈️ Flight search & filtering
- ❤️ Favorites/Wishlist
- ⭐ Reviews & ratings
- 💰 Price alerts
- 👤 User profile
- 📝 Booking history
- 🔍 Flight details page
- 📄 Profile page

## Classic Architecture - The Mess

### Structure After Growth
```
classic-architecture/
├── components/          # 8+ components mixed together
│   ├── SearchBar.tsx    # Has search logic + UI
│   ├── FlightCard.tsx   # Has booking logic + UI
│   ├── Filters.tsx      # Has filter logic + UI
│   ├── UserProfile.tsx  # Has user logic + UI
│   ├── FavoriteButton.tsx
│   ├── FlightReviews.tsx
│   ├── PriceAlert.tsx
│   └── BookingHistory.tsx
├── pages/               # Pages with mixed concerns
│   ├── HomePage.tsx
│   ├── ResultsPage.tsx  # Data fetching + UI
│   ├── FlightDetailsPage.tsx  # Everything mixed
│   └── ProfilePage.tsx
├── services/            # 6+ service files
├── hooks/               # Some logic here
└── utils/               # Some logic here
```

### Problems Visible

1. **Logic Scattered Everywhere**
   - Favorite logic in `FavoriteButton.tsx`, `FlightCard.tsx`, `FlightDetailsPage.tsx`
   - Review logic in `FlightReviews.tsx` and potentially other places
   - User logic in `UserProfile.tsx` and pages

2. **Tight Coupling**
   - Components directly import from each other
   - Hard to change one thing without affecting others
   - `FlightCard` imports `FavoriteButton`, `PriceAlert`, `useBooking`

3. **Mixed Concerns**
   - `FlightDetailsPage.tsx` has data fetching, state management, and UI all together
   - `UserProfile.tsx` has API calls, state, and UI rendering

4. **Hard to Find Code**
   - Where is favorite toggle logic? Could be in component, hook, or service
   - Where is review submission? Component or service?

## Modular Architecture - Better Organization

### Structure After Growth
```
modular-architecture/
├── modules/
│   ├── search/          # All search code together
│   │   ├── index.ts      # Public API
│   │   ├── model/        # Logic separated
│   │   └── ui/           # UI separated
│   ├── favorites/        # All favorite code together
│   ├── reviews/          # All review code together
│   ├── price-alerts/     # All price alert code together
│   ├── user/             # All user code together
│   ├── booking-history/  # All booking history code together
│   └── booking/
├── pages/               # Pages compose modules
└── shared/              # Shared utilities
```

### Improvements Visible

1. **Better Organization**
   - Each feature has its own module
   - Logic separated from UI (`model/` vs `ui/`)
   - Public APIs via `index.ts`

2. **Clearer Boundaries**
   - `modules/favorites/` contains ALL favorite-related code
   - `modules/reviews/` contains ALL review-related code
   - Easy to find where code lives

3. **Reusability**
   - `FavoriteButton` can be used anywhere via `modules/favorites`
   - `FlightReviews` can be reused via `modules/reviews`

### Remaining Issues

1. **Modules Can Still Couple**
   - Modules can import from each other
   - `FlightCard` imports from multiple modules
   - No strict rules preventing cross-module dependencies

2. **Shared Folder Grows**
   - `shared/services/` becomes another "God folder"
   - `shared/types/` grows large
   - Hard to know what's truly shared vs module-specific

3. **Boundaries Blur**
   - Is `FlightCard` a component or part of a module?
   - Where does shared logic belong?

## FSD Architecture - Clear Layers

### Structure After Growth
```
fsd-architecture/
├── app/                 # Global config
├── pages/               # Page composition only
│   ├── home/
│   ├── results/
│   ├── flight-details/  # Just composes widgets
│   └── profile/         # Just composes widgets
├── widgets/             # Composite UI blocks
│   ├── search-section/
│   ├── flight-list/
│   ├── flight-card-with-actions/  # Combines entity + features
│   └── reviews-section/          # Combines features
├── features/            # Business capabilities
│   ├── search-bar/
│   ├── flight-filters/
│   ├── booking-flow/
│   ├── toggle-favorite/      # Single responsibility
│   ├── create-review/        # Single responsibility
│   ├── view-reviews/         # Single responsibility
│   ├── create-price-alert/   # Single responsibility
│   ├── user-profile/         # Single responsibility
│   └── view-booking-history/ # Single responsibility
├── entities/            # Domain models
│   ├── flight/          # Flight data + API + UI component
│   ├── booking/         # Booking data + API
│   ├── user/            # User data + API
│   ├── review/          # Review data + API
│   ├── favorite/        # Favorite data + API
│   └── price-alert/     # PriceAlert data + API
└── shared/              # Generic, reusable code
    ├── ui/              # Button, Input, Select
    └── lib/             # Formatters, utilities
```

### Benefits Visible

1. **Strict Layering**
   - Pages → Widgets → Features → Entities → Shared
   - Clear dependency direction
   - Features can't depend on each other
   - Entities are pure domain models

2. **Single Responsibility**
   - `toggle-favorite` feature ONLY handles favorite toggling
   - `create-review` feature ONLY handles review creation
   - `view-reviews` feature ONLY handles viewing reviews
   - Each feature is independent and reusable

3. **Clear Separation**
   - Entities = Data models + APIs
   - Features = Business logic + UI for specific capability
   - Widgets = Composition of entities + features
   - Pages = Top-level composition

4. **No Cross-Feature Coupling**
   - `toggle-favorite` can't accidentally depend on `create-review`
   - Features are isolated
   - Changes to one feature don't affect others

5. **Easy to Find Code**
   - Want favorite logic? → `features/toggle-favorite/`
   - Want review API? → `entities/review/api/`
   - Want to see reviews? → `features/view-reviews/`
   - Want to create review? → `features/create-review/`

## Code Comparison Examples

### Favorite Functionality

**Classic:**
- Logic scattered: `FavoriteButton.tsx`, `FlightCard.tsx`, `FlightDetailsPage.tsx`
- Service: `services/favoriteService.ts`
- Hard to find all related code

**Modular:**
- All in: `modules/favorites/`
- Clear structure: `model/useFavorites.ts` + `ui/FavoriteButton.tsx`
- Public API: `modules/favorites/index.ts`

**FSD:**
- Entity: `entities/favorite/` (data + API)
- Feature: `features/toggle-favorite/` (business logic + UI)
- Used in: `widgets/flight-card-with-actions/`
- Clear separation of concerns

### Review Functionality

**Classic:**
- Component: `components/FlightReviews.tsx` (has everything)
- Service: `services/reviewService.ts`
- Logic mixed with UI

**Modular:**
- Module: `modules/reviews/`
- Separated: `model/useReviews.ts` + `ui/FlightReviews.tsx`
- Better but still in one module

**FSD:**
- Entity: `entities/review/` (data + API)
- Features: 
  - `features/view-reviews/` (viewing)
  - `features/create-review/` (creating)
- Widget: `widgets/reviews-section/` (composes both)
- Clear separation: viewing vs creating are separate features

## Key Takeaways

### Classic Architecture
- ❌ Logic scattered everywhere
- ❌ Hard to find related code
- ❌ Tight coupling
- ❌ Mixed concerns
- ✅ Simple to start

### Modular Architecture
- ✅ Better organization
- ✅ Logic separated from UI
- ✅ Clearer boundaries
- ⚠️ Modules can still couple
- ⚠️ Shared folder grows
- ✅ Good middle ground

### FSD Architecture
- ✅ Strict layering prevents coupling
- ✅ Single responsibility per feature
- ✅ Easy to find code by purpose
- ✅ Features are isolated
- ✅ Scales well
- ⚠️ More complex to set up

## When Complexity Grows

- **Classic**: Becomes unmaintainable quickly
- **Modular**: Stays manageable but boundaries blur
- **FSD**: Maintains clarity and structure

The differences become **much more apparent** as features grow!

