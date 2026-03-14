# Corporate Finance OS

A B2B SaaS web application prototype designed for CEOs, CFOs, and founders to assess financing routes, become financing-ready, organize financing deals, and monitor KPIs and post-funding obligations.

## Features

- **Authentication & Roles**: Simple demo authentication with Admin, Company Owner, Advisor, and Viewer roles.
- **Company Profile**: Manage core company details, financials, and funding goals.
- **Funding Navigator**: AI-driven rule-based engine recommending financing routes based on company profile.
- **Readiness Engine**: Track and manage financing readiness checklists.
- **Data Room**: Secure document storage and sharing with folder organization.
- **Deal Pipeline**: Kanban-style view to manage active financing opportunities.
- **KPIs & Obligations**: Monitor performance metrics and post-funding compliance.
- **Dashboard**: High-level overview of company readiness, active deals, and key metrics.

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open the application in your browser (usually `http://localhost:3000`).

## Demo Data

The application comes pre-loaded with seed data for three demo companies:
1. **CloudSync Inc.** (B2B SaaS, Series A)
2. **Precision Parts Ltd.** (Manufacturing, Mature)
3. **EcoWear** (E-commerce, Seed)

You can switch between users and companies using the dropdowns in the top header.

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, React Router
- **State Management**: Zustand
- **UI Components**: Custom components built with Tailwind CSS and Lucide React icons
- **Icons**: Lucide React
