# DineFlow — Project Requirements

**Document status:** Initial MVP specification  
**Project:** DineFlow  
**Product type:** Reusable restaurant website and management system  
**Initial implementation stack:** React + Vite + JavaScript, Tailwind CSS, Node.js + Express, MongoDB + Mongoose

---

## 1. Project overview

DineFlow is a full-stack web application that gives a restaurant a public website and a private administration area.

Customers can discover the restaurant, browse its menu, submit food orders, and request table reservations. Authorized restaurant administrators can manage menu content, reservations, orders, and basic restaurant information.

The first release is a reusable single-restaurant template. Restaurant-specific information must be configurable rather than hardcoded throughout the application.

## 2. Project objectives

1. Provide a responsive public website for a restaurant.
2. Allow customers to browse menu items and submit orders.
3. Allow customers to request table reservations.
4. Provide a secure admin area for restaurant operations.
5. Keep frontend and backend responsibilities separate.
6. Build reusable components and maintainable modules.
7. Prepare the application for later deployment and customization for different restaurant clients.

## 3. User roles

### 3.1 Customer

A customer can:

- View the restaurant homepage and information.
- View menu categories and available menu items.
- Search and filter menu items.
- View menu item details, price, image, and availability.
- Add items to a cart and update quantities.
- Submit an order with contact details and fulfilment preference.
- Submit a table reservation request.
- View restaurant contact information and opening hours.

For the MVP, customer accounts are not required. Orders and reservations can be submitted using customer contact details.

### 3.2 Administrator

An administrator can:

- Sign in securely.
- View dashboard summary information.
- Create, read, update, and delete menu categories.
- Create, read, update, and delete menu items.
- Mark menu items available or unavailable.
- View reservation requests.
- Confirm or reject reservations.
- View incoming orders.
- Update order statuses.
- Update basic restaurant information and opening hours.

### 3.3 Staff

Staff accounts and granular staff permissions are outside the initial MVP. The authorization design should not prevent adding a staff role later.

## 4. Functional requirements

### FR-01 — Public restaurant website

- Display restaurant name, description, contact details, opening hours, and location text.
- Provide navigation to Home, Menu, Reservations, and Contact sections/pages.
- Display responsive layouts on mobile, tablet, and desktop.
- Read restaurant content from the backend settings API where appropriate.

### FR-02 — Menu browsing

- Retrieve active categories and available menu items from the backend.
- Filter menu items by category.
- Search menu items by name.
- Display item name, description, price, image, and availability.
- Do not allow unavailable items to be added to the cart.

### FR-03 — Cart

- Add an available menu item to the cart.
- Change item quantities.
- Remove items.
- Display a subtotal and order summary.
- Persist the cart locally for the current browser session or using local storage.
- Treat all client-side prices as display-only; the backend must recalculate totals from database prices.

### FR-04 — Order submission

- Collect customer name, phone number, optional email, fulfilment type, and relevant notes.
- Support the initial fulfilment options `pickup` and `delivery`.
- For delivery, collect a delivery address.
- Submit the order to the backend.
- Validate item IDs, quantities, availability, and prices on the server.
- Create the order with an initial status of `pending`.
- Return an order reference and confirmation summary.
- Payment processing is not part of the initial MVP. The initial payment method is `pay_on_collection` for pickup or `pay_on_delivery` for delivery.

### FR-05 — Table reservations

- Collect customer name, phone, optional email, requested date, requested time, party size, and optional special request.
- Validate required fields and business rules on the server.
- Check the restaurant's opening hours and configured reservation capacity.
- Prevent overbooking according to the reservation rules.
- Create new reservations with status `pending`.
- Return a reservation reference.
- Clearly tell customers that a request is not confirmed until the restaurant confirms it.

### FR-06 — Administrator authentication

- Provide an admin login page.
- Authenticate credentials through the backend.
- Hash passwords; never store plaintext passwords.
- Protect admin API routes using authentication middleware and role checks.
- Provide logout functionality on the frontend.
- Do not expose registration publicly in the MVP. Initial admin creation must use a controlled seed or setup process.

### FR-07 — Admin dashboard

Display useful summary values from real backend data, such as:

- Number of pending reservations.
- Number of orders awaiting processing.
- Number of menu items.
- Number of categories.
- Recent orders and reservations.

Do not use hardcoded sample statistics in the production dashboard.

### FR-08 — Menu and category management

Administrators can:

- Create and edit categories.
- Set category display order and active state.
- Create and edit menu items.
- Assign a menu item to a category.
- Set item price, description, image URL, and availability.
- Mark items as featured.
- Delete or deactivate records safely.

If a category is referenced by menu items, prevent accidental destructive deletion or require reassignment.

### FR-09 — Reservation management

Administrators can:

- View reservations.
- Filter by date and status.
- View reservation details.
- Confirm or reject pending requests.
- Cancel a confirmed reservation when necessary.
- Add an internal admin note if supported.

Only valid status transitions should be accepted.

### FR-10 — Order management

Administrators can:

- View orders.
- Filter orders by status and date.
- View order line items and customer details.
- Update order status through permitted transitions.
- Cancel an order where permitted.

### FR-11 — Restaurant settings

Administrators can update:

- Restaurant name and description.
- Phone, email, and address.
- Opening hours.
- Currency code.
- Reservation settings, including maximum party size and capacity rules.
- Basic social links if included in the UI.

## 5. Non-functional requirements

### NFR-01 — Usability

The application must have clear navigation, readable forms, useful validation messages, and loading, empty, success, and error states.

### NFR-02 — Responsive design

Public and admin interfaces must work on common mobile, tablet, and desktop viewport sizes.

### NFR-03 — Security

- Validate and sanitize untrusted input on the server.
- Hash passwords with a suitable password hashing algorithm.
- Keep secrets in environment variables.
- Restrict admin routes by role.
- Apply rate limiting to login and public submission endpoints.
- Use secure CORS configuration.
- Do not reveal stack traces or secrets in API responses.
- Never trust client-provided prices, totals, user roles, or availability decisions.

### NFR-04 — Maintainability

Use modular frontend and backend structures. Keep database access and business rules out of UI components and route definitions where practical.

### NFR-05 — Reliability

Handle database failures, invalid input, missing records, and unexpected errors consistently.

### NFR-06 — Performance

Use pagination for growing admin lists, database indexes for common queries, and appropriately sized images.

## 6. Business rules

1. All prices are stored as numeric values in the restaurant's configured currency. Use a consistent precision strategy and avoid floating-point arithmetic errors in financial calculations.
2. The backend recalculates every order total using current menu item prices.
3. An unavailable menu item cannot be ordered.
4. New orders begin with status `pending`.
5. New reservations begin with status `pending`.
6. A reservation is not confirmed until an administrator confirms it.
7. Reservation capacity and opening-hour checks are performed by the backend.
8. Admin-only operations require an authenticated administrator.
9. The initial release supports one restaurant configuration per deployment.
10. Real online payment integration is deferred to a later phase.

## 7. Out of scope for the MVP

- Multi-tenant SaaS management of many restaurants in one deployment.
- Customer accounts and order history.
- Live online payment processing.
- Delivery-driver assignment and live tracking.
- SMS and WhatsApp notifications.
- Loyalty points, coupons, and advanced promotions.
- Advanced analytics and accounting.
- Granular staff roles and permissions.
- Multi-language content management.

## 8. Suggested acceptance criteria

### Customer ordering

- A customer can browse available menu items and add them to a cart.
- The customer can submit an order with valid contact and fulfilment details.
- The backend rejects invalid item IDs, invalid quantities, and unavailable items.
- The backend calculates the final total using database prices.
- The created order appears in the admin order list.

### Reservations

- A customer can submit a reservation request with valid details.
- Invalid dates, party sizes, or closed-time requests are rejected.
- New reservations appear as pending in the admin area.
- An administrator can confirm or reject a pending reservation.
- The resulting status is reflected when the admin reloads the reservation list.

### Administration

- Unauthenticated users cannot access protected admin APIs.
- An administrator can manage categories and menu items.
- Dashboard counts are based on database records.
- Invalid status transitions are rejected.

## 9. Delivery phases

### Phase 1 — Functional MVP

Implement all in-scope customer and admin workflows with a simple consistent interface. Prioritize correctness, validation, security, and end-to-end functionality.

### Phase 2 — UI/UX enhancement

Improve visual quality, typography, spacing, responsive behavior, imagery, animations, and feedback states without rewriting stable business logic.

### Phase 3 — Deployment and commercialization

Add Docker, CI/CD, production environment configuration, Nginx, HTTPS, backups, monitoring, and a repeatable restaurant customization process.
