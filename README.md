# Trip Feedback & Driver Dashboard

Assignment A for MoveInSync. Travelers submit feedback for a trip, and the transport manager sees average ratings per driver.

Live demo: https://moveinsyncassignment.vercel.app/

## Tech stack

- Next.js (React) with TypeScript
- Tailwind CSS

## Features

- Select a trip, give a 1-5 star rating, answer "Was the driver on time?" and "Was the cab clean?", and add an optional comment (max 200 characters)
- Form validation, and a trip can only be rated once
- Dashboard with trips, ratings and average rating for each driver
- Drivers below 3.5 are marked as low, with a filter to show only them
- Click a driver to see their individual feedback
- Bar chart of average rating per driver

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Project structure

```
src/
  app/                    page and layout
  components/
    trip-feedback/        form, dashboard and chart components
    ui/                   small shared components
  lib/trip-feedback/      types and mock trip data
```
