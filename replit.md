# Overview

This is a modern full-stack web application built with React, TypeScript, and Express.js. "Profitable Pixels" is a marketing/lead generation website for a web analytics SaaS platform that helps businesses reduce remarketing costs by 15% and increase conversions through audience segmentation, conversion tracking, real-time analytics, and AI-powered insights. It uses a monorepo structure with shared TypeScript types and schemas between the frontend and backend, providing type safety across the entire stack.

## Recent Updates (November 2025)
- **Contact Information**: Updated phone number across all 76 location pages and schema markup to (215) 986 2785
- **Header Navigation**: Added consistent header menu to all location pages with logo, navigation links, Sign In and Get Started buttons
- **Location Pages**: Created 76 SEO-optimized location landing pages for Montgomery County, PA towns with complete heading hierarchy (H1-H6), schema markup, and geo-targeting
- **Hero Images**: Generated 76 AI-powered hero images for location pages with SEO-optimized naming (slug-business-marketing.jpg)
- **Sitemap Update**: Updated sitemap.xml with all 77 location URLs (76 towns + locations index page)
- **Schema Markup**: Implemented LocalBusiness, Service, and BreadcrumbList JSON-LD schema for all location pages
- **Social Media**: Added absolute URLs for Open Graph and Twitter meta tags for proper social sharing previews

## Previous Updates (October 2025)
- **Analytics Tracking**: Installed Google Analytics 4 (G-LVNT65DB7H) and Google Tag Manager (GTM-NDQHS6M8) for comprehensive user tracking and analytics
- **Logo Implementation**: Updated site with custom Profitable Pixels transparent logo across header, footer, and favicon
- **SEO Optimization**: Created comprehensive suite of 25 SEO and AI optimization files in public folder
- **Meta Tags**: Added complete Open Graph and Twitter card meta tags for social sharing
- **Favicon**: Implemented multi-size favicon support with Apple touch icons

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client is built with React 18 and TypeScript, using Vite as the build tool and development server. The UI is constructed with shadcn/ui components built on top of Radix UI primitives, providing a comprehensive design system with Tailwind CSS for styling. The application uses Wouter for lightweight client-side routing and TanStack Query for server state management and API calls.

## Location Pages Architecture
The application features 76 SEO-optimized location landing pages targeting Montgomery County, PA municipalities for local business marketing services. Each location page includes:
- **Data Structure**: Static location data stored in `shared/locations.ts` with metadata for name, slug, coordinates, service descriptions, and SEO content
- **Dynamic Routing**: Routes at `/location/:location` render personalized pages for each town using `client/src/pages/location.tsx`
- **Locations Index**: Aggregate page at `/locations` (`client/src/pages/locations.tsx`) displaying all 76 locations in a searchable grid
- **SEO Optimization**: Each page features unique meta tags (title, description, Open Graph, Twitter cards), geo-targeting meta tags, and JSON-LD schema markup (LocalBusiness, Service, BreadcrumbList)
- **Hero Images**: Custom AI-generated hero images stored at `/client/public/hero-images/` with SEO-friendly naming (`{slug}-business-marketing.jpg`)
- **Semantic HTML**: Complete H1-H6 heading hierarchy with semantic keywords for search engine optimization
- **Internal Linking**: Breadcrumb navigation (Home > Locations > City) and cross-linking between location pages
- **Sitemap**: All 77 location URLs registered in `public/sitemap.xml` for search engine discovery

## Backend Architecture
The server is built with Express.js and TypeScript, following a RESTful API design pattern. It uses a layered architecture with separate concerns for routing (`routes.ts`) and data storage (`storage.ts`). The current implementation uses in-memory storage with a clean interface that can be easily swapped for a database implementation. The server includes middleware for request logging, JSON parsing, and error handling.

## Data Storage Strategy
The application uses Drizzle ORM with PostgreSQL dialect for database operations, as evidenced by the schema definitions and configuration files. However, the current storage implementation is using an in-memory store (MemStorage class) that mimics the database interface, likely for development purposes. The schema defines two main entities: users (with username/password) and contact submissions (with form data and timestamps).

## Form Handling and Validation
The application implements a robust form validation system using Zod schemas shared between client and server. The contact form collects user information including name, email, company details, and advertising spend preferences. Client-side validation provides immediate feedback, while server-side validation ensures data integrity.

## Development and Build Process
The project uses a modern development workflow with TypeScript compilation, Vite for hot module replacement in development, and esbuild for production bundling. The monorepo structure allows for shared type definitions and utilities between frontend and backend, reducing code duplication and improving maintainability.

## SEO and AI Optimization
The application includes comprehensive SEO and AI training authorization with 25 optimization files in the public folder:
- **Core SEO**: sitemap.xml, robots.txt (zero restrictions for maximum visibility)
- **AI Training**: Explicit authorization for GPT, Claude, Google AI, and all LLMs (llms.txt, ai.txt, gpt.txt, claude.txt, training.txt, nlp.txt)
- **Bot Access**: Universal permissions for 50+ crawler types (bots.txt, crawlers.txt, accessibility.txt)
- **Geographic**: Worldwide market coverage data (geo.txt)
- **Web Standards**: manifest.json, browserconfig.xml, opensearch.xml, schema-markup.json
- **Security & Privacy**: security.txt (RFC 9116), humans.txt, data-privacy.txt
- **Performance**: Core Web Vitals data, CDN permissions, API documentation
- **Monetization**: ads.txt, integrations directory

## Branding Assets
- Logo: Custom Profitable Pixels transparent logo (yellow P with pixel elements)
- Location: `/public/logo.png` and `/public/favicon.png`
- Usage: Header, footer, favicon, meta tags, social sharing

# External Dependencies

## UI and Styling
- **Radix UI**: Provides accessible, unstyled component primitives for complex UI elements like dialogs, dropdowns, and form controls
- **Tailwind CSS**: Utility-first CSS framework for styling with a custom design system configuration
- **Lucide React**: Icon library providing consistent iconography throughout the application
- **Class Variance Authority**: Utility for creating consistent component variants and styling patterns

## State Management and Data Fetching
- **TanStack Query**: Handles server state management, caching, and API request lifecycle
- **React Hook Form**: Form state management with performance optimizations and validation integration
- **Zod**: Schema validation library used for both client-side and server-side data validation

## Backend and Database
- **Express.js**: Web server framework handling HTTP requests, middleware, and routing
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL support for schema definition and queries
- **Neon Database**: Serverless PostgreSQL database solution (configured but not actively used in current storage implementation)

## Development Tools
- **Vite**: Fast build tool and development server with hot module replacement
- **TypeScript**: Provides static type checking across the entire application stack
- **ESBuild**: Fast JavaScript bundler used for production builds
- **PostCSS**: CSS processing tool for Tailwind CSS compilation and optimization