# DineFlow — API Contract

**Base path:** `/api`  
**Format:** JSON  
**Authentication:** Bearer JWT for protected admin endpoints  
**Status:** Initial MVP contract — frontend and backend agents must agree on changes before implementation.

---

## 1. General conventions

### Base URL

Development example:

```text
http://localhost:5000/api
```

The actual host and port must come from environment configuration.

### Headers

For JSON requests:

```http
Content-Type: application/json
```

For protected admin requests:

```http
Authorization: Bearer <access-token>
```

### Success response convention

Use a consistent response shape:

```json
{
  "success": true,
  "message": "Request completed successfully",
  "data": {}
}
```

For paginated lists:

```json
{
  "success": true,
  "message": "Records retrieved",
  "data": {
    "items": [],
    "pagination": {
      "page": 1,
      "limit": 10,
      "totalItems": 0,
      "totalPages": 0
    }
  }
}
```

### Error response convention

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "phone",
      "message": "A valid phone number is required"
    }
  ]
}
```

Do not return stack traces, secrets, password hashes, or internal implementation details.

### Common status codes

| Code | Meaning |
|---:|---|
| 200 | Successful read or update |
| 201 | Resource created |
| 400 | Invalid request or validation error |
| 401 | Missing or invalid authentication |
| 403 | Authenticated but not authorized |
| 404 | Resource not found |
| 409 | Conflict, such as duplicate or capacity conflict |
| 429 | Rate limit exceeded |
| 500 | Unexpected server error |

## 2. Authentication

### POST `/auth/login`

**Access:** Public, rate limited

Request:

```json
{
  "email": "admin@example.com",
  "password": "example-password"
}
```

Response `200`:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "USER_OBJECT_ID",
      "name": "Restaurant Admin",
      "email": "admin@example.com",
      "role": "admin"
    },
    "accessToken": "JWT_ACCESS_TOKEN"
  }
}
```

Rules:
- Return a generic error for invalid credentials.
- Do not return password hashes.
- Token expiry and storage strategy must be documented in implementation.
- If using browser storage, assess XSS risks; prefer secure, HttpOnly cookies where the architecture supports them.

### GET `/auth/me`

**Access:** Admin

Response `200`:

```json
{
  "success": true,
  "data": {
    "id": "USER_OBJECT_ID",
    "name": "Restaurant Admin",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

### POST `/auth/logout`

**Access:** Admin, if server-managed sessions/cookies are used

If using stateless bearer JWTs without a revocation mechanism, logout is primarily client-side token removal. Do not claim that a stateless token has been revoked unless revocation is implemented.

## 3. Public restaurant settings

### GET `/settings/public`

**Access:** Public

Returns only fields intended for public display:

```json
{
  "success": true,
  "data": {
    "restaurantName": "The Green Table",
    "description": "Fresh food, thoughtfully prepared.",
    "phone": "+94XXXXXXXXX",
    "email": "hello@example.com",
    "address": "Restaurant address",
    "timezone": "Asia/Colombo",
    "currency": "LKR",
    "openingHours": [],
    "deliveryEnabled": true
  }
}
```

Do not expose internal settings or admin-only values.

## 4. Public menu

### GET `/categories`

**Access:** Public

Query parameters:
- `activeOnly` — optional boolean; public default is `true`.

Response data is an array of active categories.

### GET `/menu`

**Access:** Public

Query parameters:
- `category` — optional category ID or slug.
- `search` — optional search text.
- `featured` — optional boolean.
- `page` — optional, default `1`.
- `limit` — optional, default `12`, enforce a server maximum.

Response example:

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "MENU_ITEM_ID",
        "name": "Garden Burger",
        "slug": "garden-burger",
        "description": "A fresh house-made burger.",
        "price": 1800,
        "currency": "LKR",
        "category": {
          "id": "CATEGORY_ID",
          "name": "Main Course",
          "slug": "main-course"
        },
        "imageUrl": "https://example.com/image.jpg",
        "isAvailable": true,
        "isFeatured": true
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 12,
      "totalItems": 1,
      "totalPages": 1
    }
  }
}
```

Public results must not include unavailable items unless an explicit product decision changes this behavior.

### GET `/menu/:idOrSlug`

**Access:** Public

Returns one available menu item. Return `404` if it does not exist or is not publicly available.

## 5. Public reservations

### POST `/reservations`

**Access:** Public, rate limited

Request:

```json
{
  "customerName": "Sample Customer",
  "phone": "+94XXXXXXXXX",
  "email": "customer@example.com",
  "date": "2026-12-01",
  "timeSlot": "19:00",
  "guests": 4,
  "specialRequest": "Window seating if available"
}
```

Response `201`:

```json
{
  "success": true,
  "message": "Reservation request received. It is pending confirmation.",
  "data": {
    "reservationCode": "RES-EXAMPLE",
    "status": "pending"
  }
}
```

Validation:
- Required customer name, phone, date, time slot, and guests.
- Email must be valid when provided.
- Date/time must be interpreted in the restaurant timezone.
- Reject past dates/times.
- Reject invalid party sizes and closed time slots.
- Check availability on the server.
- Public submission creates a `pending` reservation; it does not confirm it automatically.

## 6. Public order submission

### POST `/orders`

**Access:** Public, rate limited

Request:

```json
{
  "customer": {
    "name": "Sample Customer",
    "phone": "+94XXXXXXXXX",
    "email": "customer@example.com"
  },
  "fulfilmentType": "pickup",
  "deliveryAddress": "",
  "items": [
    {
      "menuItemId": "MENU_ITEM_OBJECT_ID",
      "quantity": 2
    }
  ],
  "paymentMethod": "pay_on_collection",
  "customerNote": "No onions, please"
}
```

For delivery, `fulfilmentType` must be `delivery`, `deliveryAddress` is required, and `paymentMethod` must be `pay_on_delivery`.

Response `201`:

```json
{
  "success": true,
  "message": "Order received",
  "data": {
    "orderNumber": "ORD-EXAMPLE",
    "status": "pending",
    "paymentStatus": "unpaid",
    "currency": "LKR",
    "subtotal": 3600,
    "deliveryFee": 0,
    "total": 3600
  }
}
```

Important rules:
- The client sends item IDs and quantities only.
- The server retrieves current prices and availability from MongoDB.
- The server calculates line totals, subtotal, delivery fee, and total.
- Reject unavailable items, invalid quantities, and empty orders.
- Never trust client-supplied prices or totals.
- Payment is not processed in the MVP.

## 7. Admin dashboard

### GET `/admin/dashboard/stats`

**Access:** Admin

Response:

```json
{
  "success": true,
  "data": {
    "pendingReservations": 0,
    "pendingOrders": 0,
    "totalMenuItems": 0,
    "totalCategories": 0,
    "recentOrders": [],
    "recentReservations": []
  }
}
```

All values must be derived from database records.

## 8. Admin categories

All endpoints in this section require admin authentication.

### GET `/admin/categories`

Optional query parameters: `page`, `limit`, `search`, `active`.

### POST `/admin/categories`

Request:

```json
{
  "name": "Main Course",
  "description": "Main meals",
  "displayOrder": 1,
  "isActive": true
}
```

Response: `201` with created category.

### PUT `/admin/categories/:id`

Updates editable category fields.

### DELETE `/admin/categories/:id`

Delete only when safe. If menu items reference the category, return `409` or require a documented reassignment/deactivation workflow.

## 9. Admin menu items

All endpoints in this section require admin authentication.

### GET `/admin/menu`

Optional query parameters: `page`, `limit`, `search`, `category`, `isAvailable`.

### POST `/admin/menu`

Request:

```json
{
  "name": "Garden Burger",
  "description": "A fresh house-made burger.",
  "price": 1800,
  "categoryId": "CATEGORY_OBJECT_ID",
  "imageUrl": "https://example.com/image.jpg",
  "isAvailable": true,
  "isFeatured": false,
  "displayOrder": 1
}
```

### GET `/admin/menu/:id`

Returns the admin view of a menu item.

### PUT `/admin/menu/:id`

Updates editable menu-item fields. Validate the category and price.

### DELETE `/admin/menu/:id`

Prefer deactivation when historical orders reference the item. Preserve existing order snapshots.

## 10. Admin reservations

All endpoints in this section require admin authentication.

### GET `/admin/reservations`

Query parameters:
- `status` — optional status filter.
- `date` — optional restaurant-local date.
- `page`, `limit` — pagination.

### GET `/admin/reservations/:id`

Returns reservation details, including internal admin note.

### PATCH `/admin/reservations/:id/status`

Request:

```json
{
  "status": "confirmed",
  "adminNote": "Confirmed by phone"
}
```

Allowed transitions must be enforced by the backend. At minimum:
- `pending` → `confirmed` or `rejected`
- `confirmed` → `cancelled`, `completed`, or `no_show`
- `rejected`, `cancelled`, `completed`, and `no_show` are terminal for the MVP unless a later rule is approved.

When confirming, re-check capacity atomically to avoid overbooking. Return `409` if capacity is no longer available.

## 11. Admin orders

All endpoints in this section require admin authentication.

### GET `/admin/orders`

Query parameters:
- `status` — optional status filter.
- `dateFrom`, `dateTo` — optional date range.
- `page`, `limit` — pagination.

### GET `/admin/orders/:id`

Returns order details and line-item snapshots.

### PATCH `/admin/orders/:id/status`

Request:

```json
{
  "status": "preparing",
  "adminNote": "Kitchen started preparation"
}
```

Allowed transitions:
- `pending` → `confirmed` or `cancelled`
- `confirmed` → `preparing` or `cancelled`
- `preparing` → `ready` or `out_for_delivery`
- `ready` → `completed`
- `out_for_delivery` → `completed`
- `completed` and `cancelled` are terminal for the MVP.

For pickup orders, `preparing` → `ready` → `completed` is the normal path. For delivery orders, `preparing` → `out_for_delivery` → `completed` is the normal path. Enforce fulfilment-specific transitions.

## 12. Admin restaurant settings

### GET `/admin/settings`

**Access:** Admin

Returns the full settings document, excluding secrets.

### PUT `/admin/settings`

**Access:** Admin

Updates restaurant profile, opening hours, currency, reservation settings, and delivery configuration. Validate all values and prevent public exposure of internal-only settings.

## 13. Authentication and authorization matrix

| Endpoint group | Public | Admin |
|---|---:|---:|
| `GET /settings/public` | Yes | Yes |
| `GET /categories` | Yes | Yes |
| `GET /menu` | Yes | Yes |
| `POST /reservations` | Yes | Yes |
| `POST /orders` | Yes | Yes |
| `/auth/login` | Yes | Yes |
| `/admin/*` | No | Yes |
| `GET /auth/me` | No | Yes |

## 14. API implementation requirements

- Use centralized error middleware.
- Validate request bodies, params, and query parameters.
- Normalize email addresses and relevant search inputs.
- Enforce maximum pagination limits.
- Use consistent response shapes.
- Apply rate limits to login, reservations, and order submission.
- Log operational errors without logging passwords, tokens, or sensitive customer data.
- Add integration tests for authentication, validation, authorization, order total calculation, and reservation capacity.
- Update this contract before changing an endpoint or response shape used by the frontend.
