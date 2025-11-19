# Feature-Sliced Design (FSD) Architecture - Travel Booking App

This example demonstrates Feature-Sliced Design architecture structure.

## Structure
```
fsd-architecture/
├── app/                # Global config, routing, providers
├── pages/              # Page-level composition
├── widgets/            # Composite UI blocks
├── features/           # Business capabilities (search-bar, filters, booking-flow)
├── entities/           # Domain models (user, flight, booking)
└── shared/             # Generic UI components, utilities, libs
```

## FSD Principles
- Strict downward dependencies (layers can only use layers below)
- Features are isolated and reusable
- Clear separation: entities → features → widgets → pages
- Prevents accidental cross-feature coupling

## Documentation

📖 **[Complete FSD Architecture Guide](./FSD_ARCHITECTURE_GUIDE.md)** - Comprehensive guide covering:
- All layers explained (app, pages, widgets, features, entities, shared)
- What goes in each folder (model, ui, api)
- Dependency rules
- Naming conventions
- Best practices
- Real examples from this codebase

