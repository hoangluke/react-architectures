# Modular Architecture - Travel Booking App

This example demonstrates a Modular architecture structure.

## Structure
```
modular-architecture/
├── pages/              # Page-level composition
├── modules/            # Feature modules (auth, search, booking)
│   ├── search/
│   ├── booking/
│   └── filters/
├── components/         # Shared UI components
├── ui/                 # Basic UI primitives
└── shared/             # Utilities, types, services
```

## Improvements Over Classic
- Better separation of concerns
- Modules encapsulate related functionality
- Public APIs via index.ts files
- Still has issues: modules can depend on each other, shared/ grows

## Documentation

📖 **[Complete Modular Architecture Guide](./MODULAR_ARCHITECTURE_GUIDE.md)** - Comprehensive guide covering:
- Structure explanation (modules, pages, components, shared)
- Module structure (model/, ui/, index.ts)
- Public APIs and encapsulation
- Dependency rules
- Best practices
- Problems and limitations
- Real examples from this codebase

