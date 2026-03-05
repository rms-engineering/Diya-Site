# Diya - Premium CPG Brand E-Commerce

A scalable, modern e-commerce platform built with Next.js App Router and Shopify Storefront API.

## Architecture Overview

This project follows a clean, scalable architecture with clear separation of concerns:

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page (product listing)
│   ├── cart/              # Cart page
│   └── products/[handle]/ # Dynamic product pages
├── components/            # Reusable UI components
│   ├── ProductCard.tsx   # Product card component
│   ├── ProductAddToCart.tsx
│   ├── Cart.tsx
│   └── Header.tsx
├── lib/                   # Business logic layer
│   └── shopify/          # Shopify API integration
│       ├── client.ts     # GraphQL client setup
│       ├── queries.ts    # GraphQL queries & mutations
│       ├── products.ts   # Product API functions
│       └── cart.ts       # Cart API functions
├── contexts/             # React Context providers
│   └── CartContext.tsx   # Cart state management
└── types/                # TypeScript type definitions
    └── shopify.ts        # Shopify-related types
```

## Features

- ✅ **App Router**: Next.js 14+ App Router for optimal performance
- ✅ **Shopify Integration**: Clean separation between UI and Shopify logic
- ✅ **Reusable Components**: ProductCard component for consistent product display
- ✅ **Dynamic Routing**: Product pages using handle-based routing (`/products/[handle]`)
- ✅ **Cart Management**: React Context for cart state with localStorage persistence
- ✅ **Mobile-First**: Responsive design with Tailwind CSS
- ✅ **Type Safety**: Full TypeScript support

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Shopify store with Storefront API access

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

3. Configure your Shopify credentials in `.env.local`:
```
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=your_storefront_access_token
```

### Getting Shopify Storefront API Access Token

1. Go to your Shopify Admin → Settings → Apps and sales channels
2. Click "Develop apps" → "Create an app"
3. Name your app and configure Storefront API scopes:
   - `unauthenticated_read_product_listings`
   - `unauthenticated_read_product_inventory`
   - `unauthenticated_write_checkouts`
   - `unauthenticated_write_customers`
   - `unauthenticated_read_customer_tags`
4. Install the app and copy the Storefront API access token

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

### Components

- **ProductCard**: Reusable product card component with image, title, price, and add-to-cart functionality
- **ProductAddToCart**: Product detail page add-to-cart component with variant selection
- **Cart**: Full cart view with item management
- **Header**: Site header with navigation and cart indicator

### Shopify Integration Layer

The `lib/shopify/` directory contains all Shopify-related logic, keeping it separate from UI components:

- **client.ts**: GraphQL client configuration
- **queries.ts**: All GraphQL queries and mutations
- **products.ts**: Product fetching functions
- **cart.ts**: Cart operations (create, add, update, remove)

### State Management

Cart state is managed via React Context (`CartContext`) with:
- LocalStorage persistence for cart ID
- Automatic cart restoration on page load
- Optimistic updates for better UX

## Key Design Decisions

1. **Separation of Concerns**: UI components are completely decoupled from Shopify API logic
2. **Type Safety**: Full TypeScript coverage with shared types in `types/shopify.ts`
3. **Mobile-First**: All components designed mobile-first with responsive breakpoints
4. **Performance**: Server-side rendering for product pages, optimized images with Next.js Image
5. **Scalability**: Modular structure allows easy addition of new features

## Next Steps

- Add product filtering and search
- Implement checkout flow
- Add user authentication
- Add product reviews
- Implement wishlist functionality
- Add analytics integration

## License

Private - Premium CPG Brand
