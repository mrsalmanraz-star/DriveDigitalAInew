# Job Portal

## Overview

A professional job portal application built for the Indian job market. The platform enables job seekers to search and apply for positions while allowing employers to post job listings. The application features user authentication via Replit Auth, job management, application tracking, and a saved jobs system. Built as a full-stack TypeScript application with React frontend and Express backend, using PostgreSQL for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state caching and synchronization
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for UI transitions
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite with path aliases (@/ for client/src, @shared for shared modules)

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API with centralized route definitions in shared/routes.ts
- **Authentication**: Replit Auth integration with OpenID Connect, session-based with PostgreSQL session store
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Validation**: Zod schemas shared between frontend and backend via drizzle-zod

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Session Storage**: PostgreSQL via connect-pg-simple
- **Schema Location**: shared/schema.ts contains all table definitions
- **Key Tables**: users, sessions, jobs, companies, applications, savedJobs

### Authentication Flow
- Replit Auth (OpenID Connect) handles user identity
- Sessions stored in PostgreSQL with 1-week TTL
- User records auto-created/updated on login via upsert pattern
- Protected routes use isAuthenticated middleware

### Project Structure
```
├── client/           # React frontend
│   ├── src/
│   │   ├── components/  # UI components (shadcn + custom)
│   │   ├── hooks/       # Custom React hooks
│   │   ├── pages/       # Route components
│   │   └── lib/         # Utilities
├── server/           # Express backend
│   ├── replit_integrations/auth/  # Auth module
│   ├── routes.ts     # API route handlers
│   ├── storage.ts    # Database operations
│   └── db.ts         # Database connection
├── shared/           # Shared code
│   ├── schema.ts     # Drizzle table definitions
│   ├── routes.ts     # API route contracts
│   └── models/       # Type definitions
```

### Build Process
- Development: tsx runs server with Vite middleware for HMR
- Production: Custom build script bundles server with esbuild, client with Vite
- Database migrations: drizzle-kit push for schema synchronization

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via DATABASE_URL environment variable
- **Drizzle Kit**: Schema migrations with `npm run db:push`

### Authentication
- **Replit Auth**: OpenID Connect provider (ISSUER_URL defaults to https://replit.com/oidc)
- **Passport.js**: Authentication middleware with openid-client strategy
- **SESSION_SECRET**: Required environment variable for session encryption

### UI Components
- **Radix UI**: Headless component primitives (dialog, dropdown, select, tabs, etc.)
- **shadcn/ui**: Pre-styled Radix components with Tailwind
- **Lucide React**: Icon library

### PWA Support
- Service worker registration in client/public/sw.js
- Web manifest at client/public/manifest.json
- Offline caching for core routes
- Installable on mobile and desktop devices

### White-Label Configuration
- All branding is configurable in `client/src/config/site.ts`
- Site name, tagline, hero text, and footer are customizable
- No hard-coded branding in components

### Deployment
- Complete deployment guide in `DEPLOYMENT_GUIDE.md`
- Can be deployed on any Node.js server with PostgreSQL
- Supports reverse proxy setup with Nginx/Apache

### Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string
- `SESSION_SECRET`: Random string for session encryption
- `REPL_ID`: Auto-provided by Replit for auth
- `NODE_ENV`: "development" or "production"