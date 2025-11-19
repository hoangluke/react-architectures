import { http, HttpResponse } from "msw";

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

export const handlers = [
  // Flight endpoints
  http.post("/api/flights/search", () => {
    return HttpResponse.json(flights);
  }),

  http.get("/api/flights/:id", ({ params }) => {
    const flight = flights.find((f) => f.id === params.id);
    if (!flight) {
      return HttpResponse.json({ error: "Flight not found" }, { status: 404 });
    }
    return HttpResponse.json(flight);
  }),

  http.post("/api/flights/:id/book", ({ params }) => {
    return HttpResponse.json({
      id: `booking-${Date.now()}`,
      flightId: params.id,
      userId: "current-user",
      status: "pending",
      createdAt: new Date().toISOString(),
    });
  }),

  // User endpoints
  http.get("/api/user", () => {
    return HttpResponse.json({
      id: "current-user",
      name: "John Doe",
      email: "john.doe@example.com",
    });
  }),

  http.put("/api/user/:id", ({ params, request }) => {
    return request.json().then((data) => {
      return HttpResponse.json({
        id: params.id,
        name: data.name,
        email: data.email,
      });
    });
  }),

  // Favorite endpoints
  http.post("/api/favorites", async ({ request }) => {
    const body = await request.json() as { flightId: string; userId: string };
    return HttpResponse.json({
      id: `favorite-${Date.now()}`,
      flightId: body.flightId,
      userId: body.userId,
    });
  }),

  http.delete("/api/favorites/:flightId", () => {
    return HttpResponse.json(null, { status: 204 });
  }),

  http.get("/api/favorites/check", ({ request }) => {
    const url = new URL(request.url);
    return HttpResponse.json({
      isFavorite: Math.random() > 0.5, // Random for demo
    });
  }),

  http.get("/api/favorites", () => {
    return HttpResponse.json([]);
  }),

  // Review endpoints
  http.get("/api/reviews", ({ request }) => {
    const url = new URL(request.url);
    const flightId = url.searchParams.get("flightId");
    
    const mockReviews = [
      {
        id: "1",
        flightId: flightId || "1",
        userId: "user-1",
        rating: 5,
        comment: "Great flight, very comfortable!",
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        flightId: flightId || "1",
        userId: "user-2",
        rating: 4,
        comment: "Good service, would fly again.",
        createdAt: new Date().toISOString(),
      },
    ];
    
    return HttpResponse.json(mockReviews);
  }),

  http.post("/api/reviews", async ({ request }) => {
    const body = await request.json() as {
      flightId: string;
      userId: string;
      rating: number;
      comment: string;
    };
    return HttpResponse.json({
      id: `review-${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
    });
  }),

  // Price alert endpoints
  http.post("/api/price-alerts", async ({ request }) => {
    const body = await request.json() as {
      origin: string;
      destination: string;
      targetPrice: number;
      userId: string;
    };
    return HttpResponse.json({
      id: `alert-${Date.now()}`,
      ...body,
      isActive: true,
      createdAt: new Date().toISOString(),
    });
  }),

  http.get("/api/price-alerts", () => {
    return HttpResponse.json([]);
  }),

  // Booking endpoints
  http.get("/api/bookings", () => {
    return HttpResponse.json([
      {
        id: "booking-1",
        flightId: "1",
        userId: "current-user",
        status: "confirmed",
        createdAt: new Date().toISOString(),
      },
    ]);
  }),

  http.get("/api/bookings/:id", ({ params }) => {
    return HttpResponse.json({
      id: params.id,
      flightId: "1",
      userId: "current-user",
      status: "pending",
      createdAt: new Date().toISOString(),
    });
  }),
];

