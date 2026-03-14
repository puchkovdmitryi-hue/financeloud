# Architecture Decisions

## Overview
Corporate Finance OS is built as a client-side Single Page Application (SPA) prototype. The goal is to provide a fast, demo-ready experience without the overhead of a complex backend infrastructure.

## Tech Stack
- **Framework**: React 19 with Vite for fast builds and HMR.
- **Routing**: React Router DOM for client-side navigation.
- **Styling**: Tailwind CSS for rapid, utility-first styling.
- **State Management**: Zustand for lightweight, global state management.
- **Icons**: Lucide React for consistent, crisp SVG icons.

## State Management & Data Persistence
For this prototype, we opted for **Zustand** to manage global state entirely on the client side. 
- **Why Zustand?** It's simpler and requires less boilerplate than Redux or React Context. It allows us to easily inject seed data and simulate backend interactions (like updating a company profile or moving a deal in the pipeline).
- **Data Persistence**: Currently, the state is held in memory. If the page is refreshed, the state resets to the initial seed data. For a prototype, this is often desirable as it allows presenters to easily reset the demo state. If persistence is needed later, Zustand's `persist` middleware can be easily added to use `localStorage`.

## UI Components
We implemented custom UI components (Card, Button, Input, Badge, Progress, Table) inspired by `shadcn/ui`.
- **Why custom components?** It gives us full control over the styling and behavior without relying on heavy component libraries. It also keeps the bundle size small and the codebase clean.
- **Styling approach**: We use `clsx` and `tailwind-merge` to handle dynamic class names and ensure Tailwind classes are applied correctly without conflicts.

## Routing & Layout
The application uses a standard dashboard layout with a persistent left sidebar for navigation and a top header for context switching (user/company).
- **Context Switching**: The top header includes dropdowns to simulate logging in as different users or switching the active company context. This is crucial for demonstrating role-based access and multi-tenant capabilities in a B2B SaaS product.

## Future Considerations (Production Path)
If this prototype were to be moved to production, the following architectural changes would be recommended:
1. **Backend**: Implement a robust backend using Node.js/Express or Next.js API routes.
2. **Database**: Use PostgreSQL with Prisma ORM for relational data modeling (Users, Companies, Deals, etc.).
3. **Authentication**: Integrate a real authentication provider (e.g., Auth0, Firebase Auth, NextAuth).
4. **File Storage**: Integrate AWS S3 or Google Cloud Storage for the Data Room.
5. **Real-time Updates**: Implement WebSockets for real-time collaboration on deals and readiness checklists.
