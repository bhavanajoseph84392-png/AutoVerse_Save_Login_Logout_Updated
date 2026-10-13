# 🚗 AutoVerse — Smart Car Showroom & Rental Platform

[![React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React_Router-v7-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Axios](https://img.shields.io/badge/Axios-1.x-5A29E4?logo=axios&logoColor=white)](https://axios-http.com/)
[![JSON Server](https://img.shields.io/badge/JSON_Server-1.0-000000?logo=json&logoColor=white)](https://github.com/typicode/json-server)
[![Deployment](https://img.shields.io/badge/Backend-Render-46E3B7?logo=render&logoColor=black)](https://autoverse-realworld-dark-1-2.onrender.com)

> A modern, real-world inspired automotive showroom and on-demand car rental platform built with **React**, **Vite**, **React Router**, **Axios**, and **JSON Server**, featuring a 47-car catalog, dynamic multi-filtering, interactive budget zones, a personalized wishlist ("My Dream Garage"), automated rental cost calculation, and full CRUD operations.

---

## 🌟 Key Highlights

- 🏎️ **47-Car Multi-Segment Catalog:** Across Sedan, SUV, Luxury, Sports, Electric, and Hatchback categories, including an exclusive Jaguar collection (F-Type, XE, XF, F-Pace, E-Pace, I-Pace).
- 🔍 **Interactive Multi-Filter Engine:** Instant search by name/model with multi-parameter filtering (brand, body style, fuel type, transmission) and price sorting (low-to-high, high-to-low).
- 💰 **Interactive Budget Zones:** Quick filtering by price brackets:
  - ₹4–6 Lakhs
  - ₹6–9 Lakhs
  - ₹9–13 Lakhs
  - ₹13–20+ Lakhs
- ⭐ **"My Dream Garage" (Wishlist):** Save favorite cars to a dedicated garage view with optimistic UI updates and backend synchronization.
- ⏱️ **Dynamic Rental Duration & Price Calculator:** Real-time automatic rental price calculation supporting daily, weekly, or multi-month durations with itemized cost breakdowns.
- 🛠️ **Full CRUD Vehicle Management:** Add, view, edit, and delete vehicle listings with pre-populated form controls.
- 🔐 **Authentication & Session Persistence:** User login and signup backed by REST API and route protection for private areas (wishlist, rentals, listing management).
- 🌐 **Production Deployment:** Frontend deployed on **Vercel** and REST API hosted on **Render**.

---

## 🏗️ Architecture & Workflows

### System Architecture

```mermaid
flowchart TD
    subgraph Client["Frontend Client (Vercel)"]
        UI["React 19 + Vite SPA"]
        Router["React Router v7"]
        ProtectedRoute["Route Guards (ProtectedRoute.jsx)"]
        Components["Components (Navbar, CarCard, SearchFilter)"]
        Pages["Pages (Home, Cars, CarDetails, Wishlist, MyRentals, CarForm)"]
        AxiosClient["Axios API Client (src/services/api.js)"]
    end

    subgraph Backend["Backend REST API (Render)"]
        API["JSON Server Engine (:3000 / $PORT)"]
        DB[("db.json Data Store")]
    end

    UI --> Router
    Router --> ProtectedRoute
    ProtectedRoute --> Pages
    Pages --> Components
    Pages --> AxiosClient
    AxiosClient -- "HTTPS REST (GET, POST, PUT, PATCH, DELETE)" --> API
    API <--> DB
```

### Data Flow & User Interaction Sequence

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

## 📁 Project Directory Structure

```
AutoVerse_Save_Login_Logout_Updated/
├── public/                 # Static public assets
├── src/
│   ├── assets/             # Brand logos, hero images, and graphics
│   ├── components/         # Reusable presentation components
│   │   ├── CarCard.jsx     # Vehicle card with specs, pricing, and actions
│   │   ├── Navbar.jsx      # Navigation header with active state & user menu
│   │   └── SearchFilter.jsx# Search input and multi-attribute filter pill bar
│   ├── pages/              # Routed view containers
│   │   ├── Home.jsx        # Landing page with hero banner & budget tiers
│   │   ├── Cars.jsx        # Complete 47-car showroom listing with filters
│   │   ├── CarDetails.jsx  # Detailed specifications & rental booking engine
│   │   ├── CarForm.jsx     # Reusable vehicle create/update form
│   │   ├── AddCar.jsx      # Admin/user car submission page
│   │   ├── EditCar.jsx     # Existing vehicle update page
│   │   ├── Wishlist.jsx    # "My Dream Garage" saved vehicles page
│   │   ├── MyRentals.jsx   # Booking history and active rental view
│   │   ├── Login.jsx       # User login page
│   │   ├── Signup.jsx      # User registration page
│   │   ├── Logout.jsx      # Session termination handler
│   │   └── NotFound.jsx    # 404 error page
│   ├── routes/
│   │   └── ProtectedRoute.jsx # Authentication route guard
│   ├── services/
│   │   └── api.js          # Configured Axios instance with Render backend URL
│   ├── App.jsx             # Top-level route configuration
│   ├── index.css           # Global dark theme styles & CSS design system
│   └── main.jsx            # React root DOM mount
├── db.json                 # JSON database with 47 cars, users, wishlist & rentals
├── eslint.config.js        # ESLint code style config
├── index.html              # HTML5 entry template
├── package.json            # Node.js dependencies & execution scripts
└── vite.config.js          # Vite build & plugin configurations
```

---

## 🧮 Dynamic Rental Pricing Engine

The rental duration calculator automatically determines pricing based on duration tiers and selected add-ons:

$$\text{Base Cost} = \text{Daily Rate} \times \text{Duration in Days}$$

- **Short-Term (1 – 6 days):** Standard daily rate.
- **Weekly Tier (7 – 29 days):** $10\%$ promotional discount applied.
- **Monthly Tier (30+ days):** $20\%$ long-term discount applied.

$$\text{Total Cost} = (\text{Discounted Daily Rate} \times \text{Days}) + \text{Add-Ons (Insurance, GPS)} + \text{Taxes}$$

---

## 📡 REST API & Data Schema

Backend live URL: `https://autoverse-realworld-dark-1-2.onrender.com`

### Endpoints

| Method | Endpoint | Description | Query Parameters / Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/cars` | Retrieve catalog cars | Supports `?brand=`, `?bodyStyle=`, `?_sort=price` |
| `GET` | `/cars/:id` | Retrieve single car details | — |
| `POST` | `/cars` | Add a new car listing | Car payload (name, brand, price, specs, etc.) |
| `PUT` | `/cars/:id` | Update full car listing | Full updated car object |
| `DELETE` | `/cars/:id` | Delete a car listing | — |
| `GET` | `/wishlists` | Retrieve all wishlist records | Supports `?userId=<id>` |
| `POST` | `/wishlists` | Save a vehicle to Dream Garage | `{ userId, carId, carData }` |
| `DELETE` | `/wishlists/:id` | Remove vehicle from wishlist | — |
| `GET` | `/rentals` | Retrieve rental bookings | Supports `?userId=<id>` |
| `POST` | `/rentals` | Book vehicle rental | `{ userId, carId, days, totalCost, bookingDate }` |
| `POST` | `/users` | User registration | `{ name, email, password }` |
| `GET` | `/users` | User authentication query | `?email=<email>&password=<password>` |

### Data Schemas (`db.json`)

#### Car Object Schema:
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

#### Rental Booking Schema:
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

## 🚀 Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.x or later)
- `npm` or `yarn`

### 1. Clone the Repository
```bash
git clone https://github.com/bhavanajoseph84392-png/AutoVerse_Save_Login_Logout_Updated.git
cd AutoVerse_Save_Login_Logout_Updated
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Local Backend (JSON Server)
In a dedicated terminal:
```bash
npm run server
```
*The local mock API will start at `http://localhost:3000`.*

### 4. Start the Frontend Development Server
In a second terminal:
```bash
npm run dev
```
*Open [http://localhost:5173](http://localhost:5173) in your browser.*

---

## 🔑 Demo Credentials

To test the authenticated user experience without creating a new account:
- **Email:** `demo@autoverse.com`
- **Password:** `demo123`

---

## 🌐 Production Deployment

- **Frontend (Vercel):** Connect your GitHub repository to Vercel. Set framework preset to `Vite`. Set build command to `npm run build` and output directory to `dist`.
- **Backend (Render):** Deploy as a Web Service. Set runtime to `Node`. Set start command to `npm run start` (`json-server db.json --host 0.0.0.0 --port $PORT`). Ensure CORS is enabled for requests coming from the Vercel domain.

---

## 💡 Technical Interview Q&A

**Q1: How do you handle optimistic UI updates when adding cars to the Dream Garage?**
> *Answer:* When the user clicks the bookmark/heart icon, the UI component immediately updates the local state (toggling the heart icon to active) so the user experiences zero lag. Simultaneously, an asynchronous Axios `POST` request is sent to `/wishlists`. If the request fails, the local state reverts and an error toast notification notifies the user.

**Q2: What was the rationale behind using JSON Server instead of a custom Express backend for the initial deployment?**
> *Answer:* JSON Server enabled rapid prototyping of standard CRUD endpoints (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) with built-in filtering, text search (`?q=`), and sorting out of the box. By encapsulating all network requests in `src/services/api.js`, the frontend remains completely agnostic of backend implementation details. Swapping to a full Node/Express or Python/Flask backend requires modifying only the service layer without touching UI components.

**Q3: How are unauthenticated users prevented from booking rentals or modifying cars?**
> *Answer:* Route protection is implemented through the `ProtectedRoute` wrapper component. It checks for a validated user session in `localStorage`. If absent, it renders a `<Navigate to="/login" replace />` redirect while preserving the intended destination path in state for post-login redirection.

---

## 👩‍💻 Author
- **Developer:** Vepada Bhavana
- **GitHub:** [@bhavanajoseph84392-png](https://github.com/bhavanajoseph84392-png)
- **LinkedIn:** [Bhavana Vepada](https://www.linkedin.com)
- **Email:** bhavanajoseph84392@gmail.com
