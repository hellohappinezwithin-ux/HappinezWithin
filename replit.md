# Happinez Within Web Platform

## Overview

Happinez Within is a comprehensive wellness and life coaching platform built for Tushar Mehta's holistic healing practice. The platform facilitates personal consultancy bookings, webinar registrations, course interest forms, and provides both user and admin dashboards. It combines modern web technologies with spiritual guidance and healing services, offering users access to various wellness programs, certificates, and personalized coaching sessions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and modern development
- **Styling**: TailwindCSS with custom CSS variables for theming and responsive design
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible interface
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for robust form processing
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Authentication**: Replit Auth integration with OpenID Connect and Passport.js
- **Session Management**: PostgreSQL session store with connect-pg-simple
- **File Structure**: Modular architecture with separated routes, storage layer, and authentication middleware

### Database Design
- **ORM**: Drizzle with PostgreSQL dialect for schema-first database management
- **Core Tables**: 
  - Users table for authentication and profile management
  - Dynamic forms table for flexible form creation (personal consultancy, webinar registration, course interest)
  - Form responses table for storing user submissions
  - Webinars table for event management
  - Webinar registrations for event attendance tracking
  - Contact submissions for general inquiries
- **Sessions**: Dedicated session storage table for secure user authentication

### Dynamic Form System
- **Flexible Form Builder**: Admin-configurable forms with JSON-based field definitions
- **Form Types**: Support for personal consultancy, webinar registration, and course interest forms
- **Field Types**: Text, email, phone, textarea, select, checkbox, radio, and date inputs
- **Validation**: Dynamic validation schema generation based on form configuration
- **Response Storage**: Structured storage of form submissions with metadata

### Authentication & Authorization
- **Provider**: Replit Auth with OpenID Connect for secure authentication
- **Session Management**: Server-side sessions with PostgreSQL storage
- **Role-Based Access**: Admin privileges for dashboard access and form management
- **Security**: HTTP-only cookies, CSRF protection, and secure session handling

### Admin Dashboard Features
- **User Management**: View and manage user accounts and profiles
- **Form Builder**: Create and modify dynamic forms with drag-and-drop interface
- **Response Analytics**: View and export form submissions and registrations
- **Webinar Management**: Create, edit, and manage webinar events
- **Content Management**: Upload certificates, materials, and manage platform content

## External Dependencies

### Database & Hosting
- **PostgreSQL**: Primary database for data persistence and session storage
- **Neon Database**: Serverless PostgreSQL hosting solution
- **Replit**: Development and hosting environment with integrated authentication

### UI & Styling
- **TailwindCSS**: Utility-first CSS framework for responsive design
- **Radix UI**: Headless UI primitives for accessibility and interaction patterns
- **Shadcn/UI**: Pre-built component library built on Radix UI
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **TypeScript**: Static type checking for improved code quality
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with autoprefixer for browser compatibility
- **Drizzle Kit**: Database migration and schema management tools

### Third-Party Services
- **Google Fonts**: Typography with Inter font family
- **External APIs**: Prepared for WhatsApp integration for notifications
- **File Storage**: Asset management for certificates and course materials
- **Email Services**: Integration ready for automated email notifications

The architecture emphasizes modularity, type safety, and scalability while maintaining simplicity for easy maintenance and feature additions. The dynamic form system allows for flexible content management without requiring code changes for new form types or fields.