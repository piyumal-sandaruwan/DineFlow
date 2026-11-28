# DineFlow — Database Schema

**Database:** MongoDB  
**ODM:** Mongoose  
**Status:** Initial MVP proposal — confirm before implementation

This document defines the initial collections, fields, relationships, indexes, and data rules. The backend must validate all writes. Mongoose schemas are not a replacement for business-rule validation in services.

---

## 1. Design principles

- One deployment represents one restaurant in the MVP.
- Use MongoDB ObjectId references for related documents.
- Store timestamps using MongoDB Date values in UTC.
- Store prices as integer minor units where practical (for LKR, store whole rupees as integers); document the currency in restaurant settings. If decimal prices are required, use a consistent Decimal128 strategy rather than JavaScript floating-point arithmetic.
- Never store plaintext passwords.
- Do not store payment-card data.
- Use `createdAt` and `updatedAt` timestamps on operational collections.
- Prefer deactivation/soft deletion for records referenced by orders or reservations.

## 2. Collections overview

| Collection | Purpose |
|---|---|
| `users` | Admin accounts and future staff accounts |
| `categories` | Menu categories |
| `menuItems` | Food and beverage items |
| `reservations` | Customer table reservation requests |
| `orders` | Customer food orders |
| `restaurantSettings` | Restaurant profile, hours, and operating rules |

## 3. User

Collection: `users`

| Field | Type | Required | Notes |
|---|---|---:|---|
| `_id` | ObjectId | Yes | MongoDB identifier |
| `name` | String | Yes | Trimmed |
| `email` | String | Yes | Lowercase, unique |
| `passwordHash` | String | Yes | Hashed password only |
| `role` | String | Yes | MVP: `admin`; future: `staff` |
| `isActive` | Boolean | Yes | Default `true` |
| `lastLoginAt` | Date | No | Updated after successful login |
| `createdAt` | Date | Yes | Mongoose timestamp |
| `updatedAt` | Date | Yes | Mongoose timestamp |

**Indexes**
- Unique index on normalized `email`.

**Rules**
- Never return `passwordHash` in API responses.
- Do not allow public self-registration in the MVP.
- Create the initial admin through a controlled seed/setup command.

## 4. Category

Collection: `categories`

| Field | Type | Required | Notes |
|---|---|---:|---|
| `_id` | ObjectId | Yes | Identifier |
| `name` | String | Yes | Unique within the deployment |
| `slug` | String | Yes | URL-friendly, unique |
| `description` | String | No | Optional |
| `displayOrder` | Number | Yes | Default `0` |
| `isActive` | Boolean | Yes | Default `true` |
| `createdAt` | Date | Yes | Timestamp |
| `updatedAt` | Date | Yes | Timestamp |

**Indexes**
- Unique index on `slug`.
- Index on `{ isActive: 1, displayOrder: 1 }`.

**Rules**
- Do not permanently delete a category while menu items reference it unless those items are reassigned.
- Public menu queries return active categories only.

## 5. MenuItem

Collection: `menuItems`

| Field | Type | Required | Notes |
|---|---|---:|---|
| `_id` | ObjectId | Yes | Identifier |
| `name` | String | Yes | Display name |
| `slug` | String | Yes | Unique |
| `description` | String | No | Item description |
| `price` | Number | Yes | Non-negative integer minor units/rupees according to project currency strategy |
| `category` | ObjectId | Yes | Reference to `categories` |
| `imageUrl` | String | No | Cloudinary or approved image URL |
| `isAvailable` | Boolean | Yes | Default `true` |
| `isFeatured` | Boolean | Yes | Default `false` |
| `displayOrder` | Number | Yes | Default `0` |
| `createdAt` | Date | Yes | Timestamp |
| `updatedAt` | Date | Yes | Timestamp |

**Indexes**
- Unique index on `slug`.
- Index on `{ category: 1, isAvailable: 1 }`.
- Index on `{ isAvailable: 1, isFeatured: 1 }`.
- Optional text index on `name` and `description` if search requirements justify it.

**Rules**
- The referenced category must exist.
- Public menu endpoints must not expose unavailable items unless explicitly requested by an authorized admin.
- Order snapshots must preserve the item name and unit price at the time of ordering.

## 6. Reservation

Collection: `reservations`

| Field | Type | Required | Notes |
|---|---|---:|---|
| `_id` | ObjectId | Yes | Identifier |
| `reservationCode` | String | Yes | Human-readable unique reference |
| `customerName` | String | Yes | Trimmed |
| `phone` | String | Yes | Validated |
| `email` | String | No | Validated when supplied |
| `date` | Date | Yes | Reservation date/time represented consistently; see time handling |
| `timeSlot` | String | Yes | Restaurant-local `HH:mm` slot |
| `guests` | Number | Yes | Positive integer within configured limit |
| `specialRequest` | String | No | Customer note |
| `status` | String | Yes | `pending`, `confirmed`, `rejected`, `cancelled`, `completed`, `no_show` |
| `adminNote` | String | No | Internal note; never returned in public response |
| `createdAt` | Date | Yes | Timestamp |
| `updatedAt` | Date | Yes | Timestamp |

**Indexes**
- Unique index on `reservationCode`.
- Index on `{ date: 1, timeSlot: 1, status: 1 }`.
- Index on `{ status: 1, createdAt: -1 }`.

**Time handling**
- Define the restaurant timezone in settings (for the initial Sri Lankan sample configuration, `Asia/Colombo`).
- Accept reservation date and time as restaurant-local values at the API boundary.
- Convert to a canonical UTC instant for storage where a specific instant is intended.
- Keep the local `timeSlot` or equivalent value for grouping and display.
- Do not rely on the server machine's local timezone.

**Rules**
- New reservations start as `pending`.
- Confirming a reservation must re-check capacity to avoid overbooking.
- Capacity checks and confirmation must be implemented safely against concurrent requests (for example, with a transaction or an atomic capacity-allocation strategy where supported).
- Public responses must not expose `adminNote`.

## 7. Order

Collection: `orders`

| Field | Type | Required | Notes |
|---|---|---:|---|
| `_id` | ObjectId | Yes | Identifier |
| `orderNumber` | String | Yes | Human-readable unique reference |
| `customer.name` | String | Yes | Customer name |
| `customer.phone` | String | Yes | Contact number |
| `customer.email` | String | No | Optional email |
| `fulfilmentType` | String | Yes | `pickup` or `delivery` |
| `deliveryAddress` | String | Conditional | Required for delivery |
| `items[]` | Array | Yes | At least one line item |
| `items[].menuItem` | ObjectId | Yes | Reference to menu item |
| `items[].itemName` | String | Yes | Snapshot at order time |
| `items[].unitPrice` | Number | Yes | Snapshot at order time |
| `items[].quantity` | Number | Yes | Positive integer |
| `items[].lineTotal` | Number | Yes | Server-calculated |
| `subtotal` | Number | Yes | Server-calculated |
| `deliveryFee` | Number | Yes | Server-calculated; default zero for pickup |
| `total` | Number | Yes | Server-calculated |
| `paymentMethod` | String | Yes | MVP: `pay_on_collection` or `pay_on_delivery` |
| `paymentStatus` | String | Yes | MVP: `unpaid`, `paid`, `refunded` |
| `status` | String | Yes | `pending`, `confirmed`, `preparing`, `ready`, `out_for_delivery`, `completed`, `cancelled` |
| `customerNote` | String | No | Customer instructions |
| `adminNote` | String | No | Internal note |
| `createdAt` | Date | Yes | Timestamp |
| `updatedAt` | Date | Yes | Timestamp |

**Indexes**
- Unique index on `orderNumber`.
- Index on `{ status: 1, createdAt: -1 }`.
- Index on `{ createdAt: -1 }`.

**Rules**
- The backend loads current menu item records and calculates all prices and totals.
- Never accept client-supplied `unitPrice`, `lineTotal`, `subtotal`, `deliveryFee`, or `total` as authoritative.
- Save item name and unit-price snapshots so historical orders remain accurate after menu changes.
- New orders start with `pending` and `unpaid`.
- Payment integration is deferred; do not mark an order paid merely because the browser says payment succeeded.

## 8. RestaurantSettings

Collection: `restaurantSettings`

The MVP should maintain one active settings document per deployment.

| Field | Type | Required | Notes |
|---|---|---:|---|
| `_id` | ObjectId | Yes | Identifier |
| `restaurantName` | String | Yes | Public name |
| `description` | String | No | Short description |
| `phone` | String | Yes | Public contact |
| `email` | String | No | Public contact |
| `address` | String | No | Display address |
| `timezone` | String | Yes | IANA timezone, e.g. `Asia/Colombo` |
| `currency` | String | Yes | ISO currency code, e.g. `LKR` |
| `openingHours` | Object/array | Yes | Per-day opening intervals and closed days |
| `reservationSettings.maxPartySize` | Number | Yes | Maximum guests per reservation |
| `reservationSettings.slotDurationMinutes` | Number | Yes | Slot interval |
| `reservationSettings.capacityPerSlot` | Number | Yes | Maximum guests or tables per slot; define capacity unit clearly |
| `deliverySettings.enabled` | Boolean | Yes | Whether delivery is offered |
| `deliverySettings.fee` | Number | Yes | Server-side fee |
| `socialLinks` | Object | No | Optional public links |
| `updatedAt` | Date | Yes | Timestamp |

**Rules**
- Ensure only one active settings document exists for the MVP.
- Validate opening-hour intervals and timezone.
- Reservation capacity must have a clearly defined unit. The initial implementation should use guest capacity per slot unless the product owner approves a table-based model.

## 9. Relationships

```text
User
  └── admin/staff account

Category 1 ─────── * MenuItem

MenuItem 1 ─────── * Order.items[]
                    (order stores item snapshot fields)

Reservation
  └── customer details stored as a snapshot

RestaurantSettings
  └── one active settings document per deployment
```

## 10. Data lifecycle and deletion

- Prefer setting `isActive: false` for categories and menu items that have historical references.
- Do not cascade-delete order records when a menu item is removed.
- Preserve order snapshots.
- Avoid storing unnecessary personal information.
- Define a retention and deletion policy before using the application with real customer data.

## 11. Open decisions to confirm before production

1. Whether reservation capacity means guests per time slot or tables per time slot.
2. Whether delivery fee is fixed or zone-based.
3. Whether menu prices are whole LKR values or support fractional values.
4. Whether customer cancellation is supported through a public reference flow.
5. Whether MongoDB deployment supports transactions for the chosen reservation allocation approach.
