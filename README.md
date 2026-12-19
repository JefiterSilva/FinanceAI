# FinanceAI

A personal finance management application that helps users track income and expenses, organize transactions by category, and understand where their money goes each month.

> *Status:* Work in progress. Project setup and database modeling are complete. Authentication and the dashboard are currently in development.

## Tech Stack

- *Next.js 14* and *React 18* — full-stack React framework
- *TypeScript* — static typing across the codebase
- *Tailwind CSS* and *shadcn/ui* — styling and UI components
- *Prisma* — type-safe database access and migrations
- *PostgreSQL* — relational database
- *Clerk* — user authentication

## Features

- [x] Project setup from scratch
- [x] Database schema modeled with Prisma
- [ ] User authentication with Clerk
- [ ] Create, edit, and delete transactions
- [ ] Income and expense categories
- [ ] Dashboard with balance and monthly summary
- [ ] Charts to visualize spending over time
- [ ] Deployed demo with a test account

## Getting Started

### Prerequisites

- Node.js 18 or later
- A PostgreSQL database
- A Clerk account

### Installation

bash
git clone https://github.com/JefiterSilva/FinanceAI.git
cd FinanceAI
npm install


Create a .env file based on .env.example and fill in your own values:

bash
DATABASE_URL="postgresql://user:password@host:5432/database"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=""
CLERK_SECRET_KEY=""


Generate the Prisma client, run the migrations, and start the development server:

bash
npx prisma generate
npx prisma migrate dev
npm run dev


Open http://localhost:3000 in your browser.

## Roadmap

1. Finish authentication and protect private routes.
2. Build the transactions CRUD with input validation.
3. Add the dashboard, balance calculation, and monthly filters.
4. Add tests for the critical business rules.
5. Deploy the application and publish a demo account.

## About This Project

FinanceAI is part of my transition into full-stack development. I am building it from scratch to practice data modeling, authentication, server-side rendering, and product development, with the goal of creating a complete application that I can explain and defend in a technical interview.
~
