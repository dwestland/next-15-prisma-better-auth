# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Development server with Turbopack on port 3500
npm run dev

# Build application (includes Prisma generation)
npm run build

# Lint code
npm run lint

# View database
npx prisma studio
```

## Core Architecture

This is a Next.js 15 App Router application focused on real estate property management with AI-powered image generation and SMS marketing automation.

### Tech Stack Foundation

- **Framework**: Next.js 15 with App Router, TypeScript, React 19
- **Database**: PostgreSQL via Prisma ORM with database-first sessions
- **Authentication**: Better Auth v1 with GitHub/Google/Resend providers
- **Storage**: AWS S3 for all image assets
- **Styling**: Tailwind CSS with Geist fonts

### Server Actions Pattern

Each page follows a consistent pattern:

- `page.tsx`: Server component with data fetching
- `[ComponentName]Client.tsx`: Client component for interactions
- `actions.ts`: Server actions for mutations and complex queries

Server actions handle all database operations, AWS S3 uploads, and external API calls. Always use `'use server'` directive and proper error handling.

### Authentication & Authorization

**Session Strategy**: Database sessions (not JWT) with NextAuth v5
**Role Hierarchy**: ADMIN > MANAGER > USER
**Protected Routes**: All main features require authentication (see middleware.ts)
**Access Control**: UI elements conditionally rendered based on user role

### Environment Requirements

Required environment variables:

- Database: `DATABASE_URL`
- Auth: `BETTER_AUTH_URL`, `AUTH_GITHUB_ID/SECRET`, `AUTH_GOOGLE_ID/SECRET`, `AUTH_RESEND_KEY/FROM/TO`

You are not able to see or modify the environment variables in the .env, .env.local, .env.staging, .env.production files - so tell the user what they should add to the files if needed.

### Development Notes

- Development server runs on port 3000 with Turbopack for faster builds
- Prisma client regeneration required after schema changes
- All forms use react-hook-form with Zod validation
- Server components preferred; minimize 'use client' usage
- AWS S3 operations include proper error handling and cleanup

### Code Style (from .cursorrules)

- Start responses with 🤖
- Use functional programming patterns with early returns
- Prefix event handlers with "handle"
- Use interfaces over types
- Implement proper error boundaries and loading states
- Follow the established server actions pattern for data mutations
