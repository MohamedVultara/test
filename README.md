# Wasla – B2B Vendor-Wholesaler Marketplace

Wasla connects **Vendors (Factories)** with **Wholesalers** for streamlined B2B ordering.

## Tech Stack

- **Angular 17** (standalone components, signals)
- **TypeScript** with strict mode
- **Supabase** (Auth, Database, Storage, Realtime)
- **TailwindCSS** for styling
- **Angular Material** (icons, snackbar)
- **ngx-translate** (English/Arabic i18n)
- **Google Maps** (delivery location)

## Features

### Vendor (Factory)
- Create private product pages (only visible to vendor)
- Upload products with images/videos, set prices & quantities
- Set minimum order quantity per product (optional)
- Set minimum total order amount (optional)
- View and manage wholesaler orders
- Review wholesalers

### Wholesaler
- Browse all verified vendors
- Order products and set delivery location via GPS
- Identity verification with document upload
- Track order status
- Review vendors

### Admin
- Create vendors/wholesalers without verification papers
- Approve/reject verification requests
- View all orders and platform statistics
- Manage vendor active status

### Payment
- Cash on delivery only

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+
- Supabase project

### Installation

```bash
cd wasla
npm install
```

### Configuration

Edit `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  supabaseUrl: 'YOUR_SUPABASE_URL',
  supabaseKey: 'YOUR_SUPABASE_ANON_KEY',
  googleMapsApiKey: 'YOUR_GOOGLE_MAPS_API_KEY',
}
```

### Database Setup

Run the SQL migrations in your Supabase SQL Editor in order:

1. `supabase/migrations/001_initial_schema.sql` – Tables, indexes, RLS policies
2. `supabase/migrations/002_triggers.sql` – Auto-profile creation, rating updates, notifications

### Supabase Storage Buckets

Create these storage buckets in Supabase:

- `product-media` – Product images and videos
- `verification-docs` – User verification documents

### Run Development Server

```bash
npm start
```

Navigate to `http://localhost:4200`.

## Project Structure

```
src/app/
├── core/
│   ├── guards/         # auth.guard, role.guard
│   └── services/       # supabase, auth, vendor, wholesaler, admin, notification, language, toast
├── features/
│   ├── auth/           # login, register
│   ├── vendor/         # shell, dashboard, pages, products, orders, reviews
│   ├── wholesaler/     # shell, vendor-list, vendor-detail, cart, orders, reviews
│   └── admin/          # shell, dashboard, vendors, wholesalers, orders, create-user
├── shared/
│   ├── components/     # toast, language-switcher, notification-bell, wasla-logo
│   └── models/         # TypeScript interfaces
└── app.routes.ts       # Lazy-loaded feature routes
```
# test
