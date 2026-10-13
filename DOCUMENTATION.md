# AutoVerse — Complete Technical Architecture & System Documentation

This document provides in-depth technical documentation for the **AutoVerse** smart car showroom and rental web application.

---

## 1. System Overview

AutoVerse is an automotive discovery and rental web application designed to deliver an interactive digital showroom experience. It combines catalog exploration, dynamic multi-attribute filtering, price-tier categorization, and user authentication with an on-demand vehicle rental engine.

- **Primary URL (Backend):** `https://autoverse-realworld-dark-1-2.onrender.com`
- **Frontend Framework:** React 19 + Vite 8
- **Routing Engine:** React Router DOM v7
- **HTTP Client:** Axios
- **Mock Data Engine:** JSON Server 1.0 (Beta)

---

## 2. Architecture & Data Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as Client Browser
    participant Router as React Router DOM
    participant Component as UI Component (Cars / CarDetails)
    participant Service as Axios Service Layer (api.js)
    participant Backend as JSON Server (Render)
    participant Storage as LocalStorage (Browser)

    User->>Router: Navigate to /cars
    Router->>Component: Render Cars Page
    Component->>Service: GET /cars with filter params
    Service->>Backend: HTTPS Request (JSON Server)
    Backend-->>Service: Return 47 Vehicle Objects
    Service-->>Component: Dispatch State Update
    Component-->>User: Render Interactive Grid & Filter Pills

    User->>Component: Click "Save to My Dream Garage"
    Component->>Storage: Verify Active User Token / ID
    alt User is Logged In
        Component->>Service: POST /wishlists { userId, carId, ... }
        Service->>Backend: Save Wishlist Entry
        Backend-->>Component: 201 Created
        Component-->>User: Update Wishlist Icon State
    else User is Not Logged In
        Component->>Router: Redirect to /login
    end
```

---

## 3. Component Architecture & Responsibilities

### 3.1 Routing Structure (`src/App.jsx`)
- `/`: **Home** — Dark-themed hero section, featured models, and interactive budget zones.
- `/cars`: **Cars** — Full catalog explorer with 47 cars, search input, filter pills, and price sorting.
- `/cars/:id`: **CarDetails** — Technical specs (engine, horsepower, fuel type, transmission), image gallery, and interactive rental booking modal.
- `/add-car`: **AddCar** — Protected route allowing vehicle listing submission via `CarForm`.
- `/edit-car/:id`: **EditCar** — Protected route allowing existing vehicle updates via `CarForm`.
- `/wishlist`: **Wishlist** — "My Dream Garage" displaying vehicles saved by the active user.
- `/my-rentals`: **MyRentals** — Historical and active rental bookings for the signed-in user.
- `/login`: **Login** — Authentication form querying `/users` endpoint.
- `/signup`: **Signup** — Registration form creating user entities in `/users`.
- `/logout`: **Logout** — Session termination clearing `localStorage`.

### 3.2 Key Components
- **`Navbar.jsx`:** Persistent navigation header featuring real-time auth status, links to Catalog, Garage, Rentals, and dynamic login/logout toggles.
- **`CarCard.jsx`:** Visual presentation card for individual vehicles. Displays thumbnail, pricing tags, spec badges (fuel, transmission, body), "Save to Garage" button, and "View Details" trigger.
- **`SearchFilter.jsx`:** Multi-faceted filtering toolbar containing:
  - Text search with debounce handling.
  - Multi-attribute pills (Brand, Body Style, Fuel, Transmission).
  - Price sorting controls (Low-to-High, High-to-Low).
- **`ProtectedRoute.jsx`:** Higher-order route wrapper inspecting `localStorage.getItem("user")`. Redirects unauthorized access attempts to `/login`.

---

## 4. Dynamic Rental Calculation Algorithm

The rental pricing engine calculates total rental expenditure based on the user's selected duration and rate tiers:

$$\text{Base Cost} = \text{Daily Rate} \times \text{Duration in Days}$$

### Duration Tiering:
- **Short Term (1 – 6 days):** Standard daily rate applied.
- **Weekly Tier (7 – 29 days):** $10\%$ automatic promotional discount applied to daily rate.
- **Monthly Tier (30+ days):** $20\%$ long-term discount applied to daily rate.

### Optional Add-Ons:
- Comprehensive Insurance: Flat fee or percentage per day.
- Roadside Assistance: Optional flat add-on.

$$\text{Final Total} = (\text{Discounted Daily Rate} \times \text{Days}) + \text{Add-Ons} + \text{Taxes}$$

---

## 5. Data Schema (`db.json`)

### 5.1 Car Entity
```json
{
  "id": "1",
  "name": "Jaguar F-Type R-Dynamic",
  "brand": "Jaguar",
  "bodyStyle": "Coupe",
  "fuelType": "Petrol",
  "transmission": "Automatic",
  "price": 9800000,
  "rentalPricePerDay": 12000,
  "budgetZone": "13-20L+",
  "image": "/images/cars/jaguar-f-type.jpg",
  "specs": {
    "engine": "5.0L Supercharged V8",
    "power": "444 hp",
    "topSpeed": "285 km/h",
    "seating": 2
  }
}
```

### 5.2 User Entity
```json
{
  "id": "usr-101",
  "name": "Bhavana Vepada",
  "email": "bhavanajoseph84392@gmail.com",
  "password": "hashed_or_plain_password",
  "createdAt": "2026-10-13T12:00:00Z"
}
```

### 5.3 Wishlist Entity
```json
{
  "id": "wl-501",
  "userId": "usr-101",
  "carId": "1",
  "addedAt": "2026-10-13T16:30:00Z"
}
```

### 5.4 Rental Entity
```json
{
  "id": "rent-801",
  "userId": "usr-101",
  "carId": "1",
  "startDate": "2026-11-01",
  "endDate": "2026-11-05",
  "days": 4,
  "totalCost": 48000,
  "status": "Confirmed"
}
```

---

## 6. Technical Interview Defense Q&A

**Q1: How do you handle optimistic UI updates when adding cars to the Dream Garage?**
> *Answer:* When the user clicks the bookmark/heart icon, the UI component immediately updates the local state (toggling the heart icon to active) so the user experiences zero lag. Simultaneously, an asynchronous Axios `POST` request is sent to `/wishlists`. If the request fails, the local state reverts and an error toast notification notifies the user.

**Q2: What was the rationale behind using JSON Server instead of a custom Express backend for the initial deployment?**
> *Answer:* JSON Server enabled rapid prototyping of standard CRUD endpoints (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) with built-in filtering, text search (`?q=`), and sorting out of the box. By encapsulating all network requests in `src/services/api.js`, the frontend remains completely agnostic of backend implementation details. Swapping to a full Node/Express or Python/Flask backend requires modifying only the service layer without touching UI components.

**Q3: How are unauthenticated users prevented from booking rentals or modifying cars?**
> *Answer:* Route protection is implemented through the `ProtectedRoute` wrapper component. It checks for a validated user session in `localStorage`. If absent, it renders a `<Navigate to="/login" replace />` redirect while preserving the intended destination path in state for post-login redirection.
