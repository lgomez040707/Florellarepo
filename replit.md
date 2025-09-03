# Florella - Floral Design Website

## Overview

Florella is a modern floral design website built as a full-stack application showcasing floral services, gallery work, and contact capabilities. The application features a visually striking homepage with animated gradient headers, comprehensive service sections, an image gallery, and a contact form. It's designed to present a professional florist business with elegant UI components and smooth user interactions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for consistent theming
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized production builds
- **Form Handling**: React Hook Form with Zod validation schemas

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with `/api` prefix routing
- **Database Layer**: Drizzle ORM for type-safe database operations
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development
- **Session Management**: Express sessions with PostgreSQL session store

### Database Design
- **Database**: PostgreSQL (configured via Drizzle)
- **Schema Management**: Drizzle migrations in `./migrations` directory
- **Type Generation**: Automatic TypeScript types from database schema
- **Current Schema**: User table with id, username, and password fields

### Authentication & Authorization
- **Session-based Authentication**: Uses `connect-pg-simple` for PostgreSQL session storage
- **User Management**: Basic user CRUD operations through storage interface
- **Security**: Password handling and session management built into the storage layer

### Development Environment
- **Monorepo Structure**: Client and server code in separate directories with shared schema
- **Hot Reload**: Vite HMR for frontend, tsx for backend development
- **Development Server**: Integrated Vite middleware for seamless full-stack development
- **Error Handling**: Custom error overlay for development debugging

### Component Architecture
- **Layout Components**: Navigation, Header, Footer for consistent page structure
- **Feature Components**: Services, Gallery, Contact sections as modular components
- **UI Components**: Reusable Shadcn/ui components with consistent styling
- **Animation**: GSAP integration for complex animations in header component

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver for database connectivity
- **drizzle-orm**: Modern TypeScript ORM for database operations
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight React router alternative

### UI and Styling
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating variant-based component APIs
- **lucide-react**: Modern icon library

### Form and Validation
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **zod**: TypeScript-first schema validation
- **drizzle-zod**: Zod schema generation from Drizzle tables

### Development Tools
- **vite**: Next-generation frontend build tool
- **tsx**: TypeScript execution environment for Node.js
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit-specific development enhancement

### Database and Sessions
- **connect-pg-simple**: PostgreSQL session store for Express
- **pg**: PostgreSQL client library

### Additional Libraries
- **date-fns**: Modern JavaScript date utility library
- **embla-carousel-react**: Lightweight carousel library
- **cmdk**: Command palette component
- **nanoid**: URL-safe unique string ID generator