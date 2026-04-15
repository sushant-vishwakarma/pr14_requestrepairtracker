# Repair Request Tracker

A simple beginner-friendly full-stack project built with Next.js, React, Node.js, and TypeScript.

## Problem solved

In hostels, apartments, classrooms, or offices, people often report maintenance issues in random chats. This project creates one place where users can:

- submit a repair request
- see all requests
- mark a request as resolved

## Tech stack

- Next.js
- React
- TypeScript
- Node.js runtime through Next.js API routes

## Features

- clean form to submit a repair issue
- request list with `Pending` and `Resolved` status
- filter requests by status
- quick dashboard counters
- simple backend API using route handlers

## Project structure

- `app/page.tsx` for the frontend UI
- `app/api/requests/route.ts` for getting and creating requests
- `app/api/requests/[id]/route.ts` for updating status
- `lib/store.ts` for a simple in-memory data store
- `types/request.ts` for TypeScript types

## How to run

1. Create your environment file:

```bash
copy .env.example .env.local
```

2. Install packages:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`

## Beginner notes

- This project uses in-memory storage, so data resets when the server restarts.
- If you want, the next step is connecting it to a real database like MongoDB or PostgreSQL.

## Bundle size optimization used

- The main `app/page.tsx` is now a server component.
- Only the interactive form and request list are sent to the browser through `components/RequestTracker.tsx`.
- Environment values are read from `lib/env.ts`, so configuration stays outside the UI code.

## Environment variables

Use these variables in local and production environments:

- `NEXT_PUBLIC_APP_NAME` for the app title shown on the page

Example:

```env
NEXT_PUBLIC_APP_NAME=Repair Request Tracker
```

## Deploy to Vercel

1. Push the project to GitHub.
2. Go to [Vercel](https://vercel.com/) and click `Add New Project`.
3. Import your GitHub repository.
4. Keep the framework preset as `Next.js`.
5. In the environment variables section, add:
   `NEXT_PUBLIC_APP_NAME=Repair Request Tracker`
6. Click `Deploy`.
7. After deployment finishes, Vercel will give you a live URL.

## Deploy to Render

1. Push the project to GitHub.
2. Go to [Render](https://render.com/) and create a new `Web Service`.
3. Connect your GitHub repository.
4. Render can use the included `render.yaml`, or you can set these manually:
   `Build Command: npm install && npm run build`
   `Start Command: npm run start`
5. Add the environment variable:
   `NEXT_PUBLIC_APP_NAME=Repair Request Tracker`
6. Click `Create Web Service`.
7. After the build is complete, Render will give you a live URL.
