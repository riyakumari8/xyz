# Sustain Studio - E-commerce Platform

## Overview

Sustain Studio is a sustainable lifestyle and creative living e-commerce platform that combines aesthetic design with storytelling. The platform showcases eco-friendly products across four main categories: Eco Living, Art & Craft, Home Décor, and Study & Productivity. Each product features origin stories, artisan details, and environmental impact information, emphasizing human-crafted, sustainable goods over mass production.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack Query (React Query) for server state
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom design system

**Design System**
- **Typography**: Playfair Display for headings (editorial feel), Poppins for body text (modern readability)
- **Color Palette**: Sage Green (#A8C3A0), Cream Beige (#F7F4EA), Dusty Rose (#DDB7A0), Matte Charcoal (#2E2E2E)
- **Layout**: Responsive design with max-width containers (max-w-7xl for sections, max-w-6xl for product grids)
- **Component Approach**: Calm, minimal, aesthetic design inspired by Etsy, Shopify minimalist stores, Parachute Home, and Muji

**Key Pages**
- Home: Hero section, featured products, category showcases, artisan highlights
- Shop: Product listing with filtering (category, tags, price range) and sorting
- Product Detail: Image gallery, artisan information, sustainability details, related products
- Cart & Checkout: Multi-step checkout flow with order summary
- Artisans: Maker profiles and stories
- Wishlist: Saved products for later

### Backend Architecture

**Technology Stack**
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript (ES Modules)
- **ORM**: Drizzle ORM
- **Build Tool**: Vite for frontend, esbuild for backend bundling

**API Structure**
- RESTful API endpoints under `/api` prefix
- Resource-based routes: `/api/products`, `/api/categories`, `/api/artisans`, `/api/cart`, `/api/wishlist`, `/api/orders`
- Guest user support with `GUEST_USER_ID` for unauthenticated shopping

**Storage Strategy**
- In-memory storage implementation (`MemStorage` class) for development
- Interface-based design (`IStorage`) allowing easy swapping to database-backed storage
- Seed data system for initial product, category, and artisan data

### Data Storage

**Database Configuration**
- **Database**: PostgreSQL (configured via Drizzle)
- **Connection**: Neon serverless PostgreSQL driver
- **Schema Management**: Drizzle Kit for migrations

**Schema Design**
- **Users**: Basic user accounts (id, email, password, name)
- **Products**: Comprehensive product data including name, description, price, images, sustainability tags, eco impact score, stock management
- **Categories**: Product categorization with slug-based routing
- **Artisans**: Maker profiles with bio, specialty, location, and quotes
- **Cart Items**: Shopping cart with quantity tracking per user
- **Wishlist Items**: Saved products per user
- **Orders**: Order tracking with items, status, and totals

**Relationships**
- Products belong to Categories (many-to-one)
- Products optionally linked to Artisans (many-to-one)
- Cart/Wishlist items reference Products and Users

### External Dependencies

**Core Dependencies**
- **@neondatabase/serverless**: PostgreSQL database connection via Neon
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-zod**: Schema validation using Zod integration
- **express**: Web server framework
- **connect-pg-simple**: Session store for PostgreSQL (configured but not actively used in current implementation)

**Frontend Libraries**
- **@tanstack/react-query**: Server state management and caching
- **@radix-ui/***: Headless UI components (accordion, dialog, dropdown, select, toast, etc.)
- **react-hook-form**: Form handling
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Runtime type validation
- **wouter**: Lightweight routing
- **embla-carousel-react**: Image carousel functionality
- **date-fns**: Date manipulation and formatting
- **lucide-react**: Icon library

**Styling**
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **tailwind-merge**: Tailwind class merging utility
- **clsx**: Conditional class name composition

**Development Tools**
- **vite**: Frontend build tool and dev server
- **tsx**: TypeScript execution for development
- **esbuild**: Backend bundling for production
- **@replit/vite-plugin-***: Replit-specific development plugins (cartographer, dev banner, runtime error modal)

**Fonts**
- Google Fonts: Playfair Display and Poppins loaded via CDN