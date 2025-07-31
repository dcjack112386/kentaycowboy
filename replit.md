# Kentay Cowboy Artist Website

## Overview

This is a full-stack artist website for Kentay Cowboy, a country rap artist. The application combines a React frontend with TypeScript, an Express backend, and PostgreSQL database using Drizzle ORM. The website features modern UI components, real-time data management, and artist-specific functionality like fan messaging, newsletter subscriptions, and booking requests.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

**July 2025**: Mobile responsive design implementation
- Enhanced mobile responsiveness across all pages (home, about, music, booking, tour, gallery, videos)
- Improved mobile navigation with touch-friendly interactions
- Optimized layouts, typography, and spacing for mobile devices
- Added proper responsive grid systems and flexible components
- Enhanced mobile forms with better input sizing and button layouts

**July 2025**: Disabled merch page and shopping cart functionality
- Removed merch page from navigation and routing
- Temporarily disabled cart drawer and checkout functionality
- Merch features can be re-enabled when needed

**July 2025**: SSL certificate and comprehensive security implementation
- Added HTTPS enforcement with automatic redirects in production
- Implemented security headers (CSP, HSTS, X-Frame-Options, etc.)
- Created rate limiting for API endpoints (100 requests/15min general, 5 bookings/hour)
- Added input sanitization and validation for all user inputs
- Configured Content Security Policy to prevent XSS attacks
- Added health check endpoint for monitoring
- Enhanced email security with input validation and sanitization

**July 2025**: Email notification system for booking requests
- Implemented SendGrid email service integration
- All booking inquiries now automatically sent to kentaybooking07@gmail.com
- Created professional HTML email templates with booking details
- Added error handling and logging for email delivery
- Maintained data storage while adding email notification layer

**January 2025**: Latest updates to website content and functionality
- Updated main title to use western "Rye" font for authentic country aesthetic
- Integrated authentic "Selfish Heart" album artwork in homepage news section
- Updated album release news to "New Album 'Selfish Heart' Out Now!" with February 5, 2025 date
- Enhanced music page with clickable track playback functionality
- Updated "Quality Time" album information with authentic Spotify data and artwork
- Fixed Tour Dates button navigation to properly link to tour page

**January 2025**: Micro-interactions with playful country rap sound effects
- Created comprehensive sound effects system with Web Audio API
- Implemented country-themed audio feedback (guitar strum, harmonica, cowbell, etc.)
- Added SoundButton component for interactive elements
- Integrated sound toggle control in header for user preference
- Added audio feedback to navigation, cart actions, and button interactions
- Embedded authentic Spotify track in music player component
- Enhanced user engagement with contextual sound cues

**January 2025**: Photo gallery page with lightbox functionality
- Created dedicated gallery page with responsive grid layout
- Implemented lightbox modal with navigation controls
- Added 6 authentic artist photos with captions
- Integrated smooth transitions and hover effects
- Added gallery to main navigation menu

**January 2025**: Complete e-commerce system with shopping cart and Stripe checkout
- Implemented shopping cart with React context state management
- Added cart drawer component to header with item count badge
- Created checkout page with Stripe payment integration
- Added database schemas for products, orders, and order items
- Configured Stripe payment processing with secure API keys
- Updated booking email to kentaybooking07@gmail.com

**January 2025**: Artist name updated from "Jake Rivers" to "Kentay Cowboy" throughout entire application
- Updated all React/TypeScript components and pages
- Updated HTML/JavaScript static version 
- Updated headers, footers, navigation, and page content
- Updated form messages and success notifications
- Updated SEO metadata and page titles

## System Architecture

The application follows a monolithic full-stack architecture with clear separation between frontend and backend concerns:

- **Frontend**: React with TypeScript, using Vite as the build tool
- **Backend**: Express.js server with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: TanStack Query for server state management

## Key Components

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite with custom configuration for development and production
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom country music theme variables
- **Forms**: React Hook Form with Zod validation
- **State Management**: TanStack Query for server state, local React state for UI

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Validation**: Zod schemas shared between frontend and backend
- **Error Handling**: Centralized error handling middleware
- **Logging**: Custom request logging with performance metrics

### Database Schema
The application uses four main tables:
- **users**: User authentication (id, username, password)
- **newsletter_subscriptions**: Email newsletter management (id, email, created_at)
- **fan_messages**: Fan message board (id, name, city, message, likes, created_at)
- **booking_requests**: Performance booking inquiries (id, contact details, event details, created_at)

### UI Component System
- **Theme**: Custom country music color scheme with CSS variables
- **Components**: Comprehensive shadcn/ui component library including forms, navigation, cards, dialogs
- **Layout**: Responsive header/footer layout with mobile navigation
- **Typography**: Serif fonts for headings, sans-serif for body text

## Data Flow

1. **Client Requests**: Frontend makes API calls using TanStack Query
2. **API Layer**: Express routes handle HTTP requests with validation
3. **Business Logic**: Storage layer abstracts database operations
4. **Database**: Drizzle ORM executes type-safe SQL queries
5. **Response**: JSON responses sent back to client with error handling

The application uses optimistic updates where appropriate and implements proper loading states and error boundaries.

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL connection
- **drizzle-orm**: Type-safe SQL query builder
- **@tanstack/react-query**: Server state management
- **@hookform/resolvers**: Form validation integration
- **wouter**: Lightweight React routing
- **zod**: Runtime type validation

### UI Dependencies
- **@radix-ui/***: Accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library
- **class-variance-authority**: Component variant management

### Development Dependencies
- **vite**: Fast build tool and dev server
- **typescript**: Type checking
- **tsx**: TypeScript execution for development

## Deployment Strategy

### Development
- **Frontend**: Vite dev server with HMR
- **Backend**: tsx for TypeScript execution with nodemon-like behavior
- **Database**: Drizzle migrations with push command

### Production Build
- **Frontend**: Vite builds optimized React bundle to `dist/public`
- **Backend**: ESBuild bundles Express server to `dist/index.js`
- **Static Serving**: Express serves built frontend files in production

### Environment Configuration
- **DATABASE_URL**: PostgreSQL connection string (required)
- **NODE_ENV**: Environment detection for development/production modes
- **REPL_ID**: Replit-specific environment detection

The application is designed to run on Replit with automatic database provisioning and includes Replit-specific development tooling and error handling.