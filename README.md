# Food Waste Hub

Food Waste Hub is a full-stack React application that helps users reduce food waste, understand the impact of discarded food, make healthier choices, and share surplus food with people or animals.

**Live project:** https://food-waste-hub.ai.studio

## Features

- **AI waste impact analysis** - Estimates how many people unused food could feed, along with water and environmental impact.
- **Health analyzer** - Accepts food names or product images and provides a health rating, harmful ingredients, health effects, alternatives, and live search grounding.
- **Portion calculator** - Generates calorie and portion guidance from age, weight, activity level, and location.
- **Donation system** - Helps assess food donation safety, request pickup, find nearby shelters, and hand off items to animal feeding.
- **Animal feeding guidance** - Provides suitability and precautions for feeding leftover food to animals.
- **Community Pulse** - Publishes impact stories, likes posts, adds replies, and loads updates in real time.
- **History ledger** - Stores impact logs and donations with deletion and pagination support.
- **Dashboard and account management** - Tracks food saved, people fed, and donations with Firebase authentication.
- **Localization and themes** - Supports English, Hindi, Spanish, French, and Arabic, along with light and dark themes.

## Tech Stack

- React 19 and TypeScript
- Vite and Express
- Tailwind CSS 4 and Motion
- Firebase Authentication
- PostgreSQL and Drizzle ORM
- Google Gemini API through `@google/genai`
- Vitest

## Prerequisites

- Node.js 18 or later
- npm or Bun
- A PostgreSQL database
- A Firebase project with Email/Password and Google authentication enabled
- A Google Gemini API key

## Local Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/fahadansari1907-spec/Food-Waste-Hub.git
   cd Food-Waste-Hub
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env.local` from the example:

   ```bash
   cp .env.example .env.local
   ```

4. Configure the environment variables described below.

5. Start the development server:

   ```bash
   npm run dev
   ```

The app normally runs on `http://localhost:3000`.

## Environment Variables

Set these values in `.env.local` for local development:

| Variable | Purpose |
| --- | --- |
| `GEMINI_API_KEY` | Enables server-side Gemini AI analysis and search grounding. |
| `SQL_HOST` | PostgreSQL host. |
| `SQL_USER` | PostgreSQL username. |
| `SQL_PASSWORD` | PostgreSQL password. |
| `SQL_DB_NAME` | PostgreSQL database name. |
| `APP_URL` | Public app URL used for hosted or self-referential links. |
| `PORT` | Optional server port; defaults to `3000`. |

The repository includes `firebase-applet-config.json`, which contains the Firebase web app configuration used by the client and Firebase Admin SDK. Do not add private credentials or API secrets to this file.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Run the Express and Vite development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm start` | Run the server with production static assets. |
| `npm run preview` | Preview the built Vite application. |
| `npm run lint` | Type-check the project with TypeScript. |
| `npm test` | Run the Vitest test suite. |
| `npm run clean` | Remove the `dist/` directory. |

## Database

The application uses PostgreSQL through Drizzle ORM. Configure the `SQL_*` environment variables and ensure the database schema defined in `src/db/schema.ts` is available before running the app.

## Production

Build and serve the application with:

```bash
npm run build
NODE_ENV=production npm start
```

The Express server serves the Vite build from `dist/` and exposes the authenticated API routes.

## Project Structure

```text
src/
  components/       Application views and shared UI
  contexts/         Authentication and preferences state
  db/               PostgreSQL schema, users, and repositories
  lib/              Firebase client and Admin setup
  middleware/       Firebase request authentication
  services/         Frontend API and Gemini service calls
  types/            Shared TypeScript types
  utils/            Quantity, calculations, and location helpers
tests/              Vitest unit tests
server.ts           Express API and Vite server
public/             Static public assets
```

## Testing

Run the test suite with:

```bash
npm test
```

Type-check the codebase with:

```bash
npm run lint
```
