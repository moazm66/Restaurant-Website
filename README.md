# TasteHub — Full Stack Restaurant Ordering

TasteHub is a responsive multi-cuisine restaurant website built with React + Vite and ASP.NET Core Web API + SQL Server.

## Included in this starter release

- Responsive Home, Menu, Cart, Checkout, About, Contact and Order Success pages.
- Product cards, category filtering, search and add-to-cart interactions.
- Cart quantity controls, remove item, subtotal calculation and LocalStorage persistence.
- ASP.NET Core REST endpoints for listing products, product details, creating orders and retrieving an order.
- SQL Server persistence through Entity Framework Core, with seeded categories and sample menu products.
- Server-side order total calculation (never trust the total sent by the browser).
- Swagger API documentation in Development.

> Scope note: checkout is currently a guest checkout demo. Authentication, admin dashboard, payment gateway, order status management and real email/SMS notifications are not implemented in this starter version. Do not collect real payment details until a payment provider and production security controls are added.

## Requirements

- Node.js 20+
- .NET 8 SDK
- SQL Server / SQL Server Express / LocalDB
- EF Core CLI: `dotnet tool install --global dotnet-ef`

## 1. Configure the database

The default connection string uses SQL Server LocalDB on Windows:

`Server=(localdb)\\MSSQLLocalDB;Database=TasteHubDb;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True`

Change `backend/TasteHub.API/appsettings.json` if your SQL Server instance is different. For example, SQL Server Express commonly uses `Server=localhost\\SQLEXPRESS;...`.

From the API project directory run:

```bash
dotnet restore
dotnet ef migrations add InitialCreate
dotnet ef database update
dotnet run
```

The API listens at `http://localhost:5080`. Swagger: `http://localhost:5080/swagger`.

## 2. Run the React frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

The frontend reads `VITE_API_URL` from the environment. Copy `.env.example` to `.env` if you want to override the default API URL.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | List available menu products |
| GET | `/api/products/{id}` | Get a product |
| GET | `/api/products?categoryId=1` | Filter by category ID |
| GET | `/api/products?search=pasta` | Search products |
| POST | `/api/orders` | Create a guest order |
| GET | `/api/orders/{id}` | Retrieve an order |

Example order body:

```json
{
  "customerName": "Alex Morgan",
  "email": "alex@example.com",
  "phone": "+201000000000",
  "address": "Alexandria, Egypt",
  "notes": "Please call on arrival",
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 3, "quantity": 1 }
  ]
}
```

The API looks up product prices in SQL Server and calculates the order total itself.

## Important production checklist

- Add ASP.NET Core Identity/JWT authentication and authorization.
- Add admin-only CRUD endpoints and an admin dashboard.
- Add server-side validation, rate limiting, structured logging and centralized exception handling.
- Restrict CORS to the deployed frontend domain and serve over HTTPS.
- Add a real payment provider; never store card details yourself.
- Store images in a managed image service and replace demo contact details and sample content.
- Add tests (xUnit for API and Vitest/React Testing Library for frontend).
