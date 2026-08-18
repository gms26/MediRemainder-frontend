# Implementation Tasks

## 1. UI Setup
- [x] Add Tailwind CSS, use #0984e3 as the primary color, #e17055 as the secondary color, and use other matching colors as and when needed.
- [x] Create landing page with header, footer, hero section, and put CTA to login/register. In header, keep the logo (you can generate an appropriate one), login and register link. In hero section, keep a heading about the website, a sub-heading, and CTA to login/register.

## 2. Auth Implementation
- [x] Implement Login page and integrate backend API for login. Ensure all fields accepted by backend API is present on the form.
- [x] Implement Register page and integrate backend API for register. Ensure all fields accepted by backend API is present on the form.

## 3. Product Dashboard
- [ ] Create a protected Dashboard route accessible only after login.
- [ ] Implement a UI to display a list of user's products.
- [ ] Highlight products that are nearing their expiry date (e.g., using color coding: red for expired, yellow for nearing expiry, green for safe).

## 4. Product Management (CRUD)
- [ ] Implement UI and integrate backend API to Add a new product (name, expiry date, category, etc.).
- [ ] Implement UI and integrate backend API to Edit an existing product.
- [ ] Implement UI and integrate backend API to Delete a product.

## 5. UPC Barcode Scanner
- [ ] Implement a barcode scanning feature using the device camera.
- [ ] Integrate a lookup service or backend API to automatically fill in product details based on the scanned UPC code.

## 6. Reminders / Notifications
- [ ] Implement a notification system or alert on the dashboard to remind users of expiring items upon login.