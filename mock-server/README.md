# Mock API Server

Standalone Express mock server for Travel Booking App examples.

## Quick Start

```bash
cd mock-server
npm install
npm start
```

Server runs on `http://localhost:3001`

## API Endpoints

### Flights

- `POST /api/flights/search` - Search flights
- `GET /api/flights/:id` - Get flight by ID
- `POST /api/flights/:id/book` - Book a flight

### User

- `GET /api/user` - Get current user
- `PUT /api/user/:id` - Update user

### Favorites

- `POST /api/favorites` - Add favorite
- `DELETE /api/favorites/:flightId` - Remove favorite
- `GET /api/favorites/check?flightId=:id&userId=:id` - Check if favorited
- `GET /api/favorites?userId=:id` - Get user favorites

### Reviews

- `GET /api/reviews?flightId=:id` - Get reviews for flight
- `POST /api/reviews` - Create review

### Price Alerts

- `POST /api/price-alerts` - Create price alert
- `GET /api/price-alerts?userId=:id` - Get user price alerts

### Bookings

- `GET /api/bookings?userId=:id` - Get user bookings
- `GET /api/bookings/:id` - Get booking by ID

## Usage in Frontend Projects

### Option 1: Use Proxy (Recommended)

Add to `vite.config.ts`:

```typescript
export default defineConfig({
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  },
});
```

### Option 2: Update API Base URL

Update fetch calls to use `http://localhost:3001/api/...`

## Development

```bash
# Start server
npm start

# Start with auto-reload (requires Node 18+)
npm run dev
```

## Mock Data

The server includes sample data:

- 6 sample flights
- Default user (current-user)
- In-memory storage (resets on restart)
