import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Mock data
const flights = [
  {
    id: "1",
    origin: "NYC",
    destination: "LAX",
    departureTime: "10:00",
    arrivalTime: "13:00",
    airline: "Delta",
    price: 299,
    duration: 180,
  },
  {
    id: "2",
    origin: "NYC",
    destination: "LAX",
    departureTime: "14:00",
    arrivalTime: "17:00",
    airline: "United",
    price: 349,
    duration: 180,
  },
  {
    id: "3",
    origin: "NYC",
    destination: "LAX",
    departureTime: "18:00",
    arrivalTime: "21:00",
    airline: "American",
    price: 279,
    duration: 180,
  },
  {
    id: "4",
    origin: "NYC",
    destination: "SFO",
    departureTime: "08:00",
    arrivalTime: "11:30",
    airline: "Delta",
    price: 399,
    duration: 330,
  },
  {
    id: "5",
    origin: "NYC",
    destination: "SFO",
    departureTime: "12:00",
    arrivalTime: "15:30",
    airline: "United",
    price: 429,
    duration: 330,
  },
  {
    id: "6",
    origin: "LAX",
    destination: "NYC",
    departureTime: "09:00",
    arrivalTime: "17:00",
    airline: "Delta",
    price: 319,
    duration: 480,
  },
];

const users = {
  "current-user": {
    id: "current-user",
    name: "John Doe",
    email: "john.doe@example.com",
    avatar: undefined,
  },
};

const bookings = [];
const favorites = [];
const reviews = [];
const priceAlerts = [];

// Helper function to generate ID
const generateId = () => Math.random().toString(36).substr(2, 9);

// Flight endpoints
app.post("/api/flights/search", (req, res) => {
  const { origin, destination, date } = req.body;

  // Filter flights based on search params
  let filteredFlights = [...flights];

  if (origin) {
    filteredFlights = filteredFlights.filter((f) => f.origin === origin);
  }

  if (destination) {
    filteredFlights = filteredFlights.filter(
      (f) => f.destination === destination
    );
  }

  // Simulate delay
  setTimeout(() => {
    res.json(filteredFlights);
  }, 300);
});

app.get("/api/flights/:id", (req, res) => {
  const { id } = req.params;
  const flight = flights.find((f) => f.id === id);

  if (!flight) {
    return res.status(404).json({ error: "Flight not found" });
  }

  res.json(flight);
});

app.post("/api/flights/:id/book", (req, res) => {
  const { id } = req.params;
  const flight = flights.find((f) => f.id === id);

  if (!flight) {
    return res.status(404).json({ error: "Flight not found" });
  }

  const booking = {
    id: generateId(),
    flightId: id,
    userId: "current-user",
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  bookings.push(booking);

  setTimeout(() => {
    res.json(booking);
  }, 500);
});

// User endpoints
app.get("/api/user", (req, res) => {
  setTimeout(() => {
    res.json(users["current-user"]);
  }, 200);
});

app.put("/api/user/:id", (req, res) => {
  const { id } = req.params;
  const user = users[id];

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  const updatedUser = { ...user, ...req.body };
  users[id] = updatedUser;

  setTimeout(() => {
    res.json(updatedUser);
  }, 300);
});

// Favorite endpoints
app.post("/api/favorites", (req, res) => {
  const { flightId, userId } = req.body;

  const favorite = {
    id: generateId(),
    flightId,
    userId,
  };

  favorites.push(favorite);

  setTimeout(() => {
    res.json(favorite);
  }, 200);
});

app.delete("/api/favorites/:flightId", (req, res) => {
  const { flightId } = req.params;
  const userId = req.query.userId || "current-user";

  const index = favorites.findIndex(
    (f) => f.flightId === flightId && f.userId === userId
  );

  if (index === -1) {
    return res.status(404).json({ error: "Favorite not found" });
  }

  favorites.splice(index, 1);

  setTimeout(() => {
    res.status(204).send();
  }, 200);
});

app.get("/api/favorites/check", (req, res) => {
  const { flightId, userId } = req.query;

  const isFavorite = favorites.some(
    (f) => f.flightId === flightId && f.userId === userId
  );

  setTimeout(() => {
    res.json({ isFavorite });
  }, 100);
});

app.get("/api/favorites", (req, res) => {
  const { userId } = req.query;

  const userFavorites = favorites.filter((f) => f.userId === userId);

  setTimeout(() => {
    res.json(userFavorites);
  }, 200);
});

// Review endpoints
app.get("/api/reviews", (req, res) => {
  const { flightId } = req.query;

  const flightReviews = flightId
    ? reviews.filter((r) => r.flightId === flightId)
    : reviews;

  setTimeout(() => {
    res.json(flightReviews);
  }, 200);
});

app.post("/api/reviews", (req, res) => {
  const { flightId, userId, rating, comment } = req.body;

  const review = {
    id: generateId(),
    flightId,
    userId,
    rating,
    comment,
    createdAt: new Date().toISOString(),
  };

  reviews.push(review);

  setTimeout(() => {
    res.json(review);
  }, 300);
});

// Price alert endpoints
app.post("/api/price-alerts", (req, res) => {
  const { origin, destination, targetPrice, userId } = req.body;

  const alert = {
    id: generateId(),
    origin,
    destination,
    targetPrice,
    userId,
    isActive: true,
    createdAt: new Date().toISOString(),
  };

  priceAlerts.push(alert);

  setTimeout(() => {
    res.json(alert);
  }, 300);
});

app.get("/api/price-alerts", (req, res) => {
  const { userId } = req.query;

  const userAlerts = userId
    ? priceAlerts.filter((a) => a.userId === userId)
    : priceAlerts;

  setTimeout(() => {
    res.json(userAlerts);
  }, 200);
});

// Booking endpoints
app.get("/api/bookings", (req, res) => {
  const { userId } = req.query;

  const userBookings = userId
    ? bookings.filter((b) => b.userId === userId)
    : bookings;

  setTimeout(() => {
    res.json(userBookings);
  }, 200);
});

app.get("/api/bookings/:id", (req, res) => {
  const { id } = req.params;
  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return res.status(404).json({ error: "Booking not found" });
  }

  setTimeout(() => {
    res.json(booking);
  }, 200);
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Mock API server is running" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Mock API server running on http://localhost:${PORT}`);
  console.log(`📋 Available endpoints:`);
  console.log(`   POST   /api/flights/search`);
  console.log(`   GET    /api/flights/:id`);
  console.log(`   POST   /api/flights/:id/book`);
  console.log(`   GET    /api/user`);
  console.log(`   PUT    /api/user/:id`);
  console.log(`   POST   /api/favorites`);
  console.log(`   DELETE /api/favorites/:flightId`);
  console.log(`   GET    /api/favorites/check`);
  console.log(`   GET    /api/reviews`);
  console.log(`   POST   /api/reviews`);
  console.log(`   POST   /api/price-alerts`);
  console.log(`   GET    /api/bookings`);
  console.log(`   GET    /health`);
});
