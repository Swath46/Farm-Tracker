# Farm Tracker MVP

A free-first Next.js starter for a farm and research tracking platform.

## Included
- Farmer and Research workspaces
- Role-aware UI shells for Admin, Agent, and User
- Farm creation form
- Field boundary drawing on an open Leaflet/OpenStreetMap map
- Weather lookup through Open-Meteo
- Scheduler for irrigation, fertilizer, and chemical tasks
- Placeholder Outlook integration settings page

## Stack
- Next.js App Router
- TypeScript
- Leaflet
- OpenStreetMap tiles
- Open-Meteo weather API

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repo into Vercel.
3. Deploy with default settings.

## Notes
- The map currently stores polygon boundaries in the browser only.
- Weather is fetched from the app's server route using Open-Meteo.
- Outlook sync is scaffolded in the UI but not yet wired to Microsoft Graph OAuth.
- Replace the default tile source for heavier usage. The default OpenStreetMap tile server is fine for development and light testing, but you should switch to a production-safe provider or self-host later.

## Recommended next build steps
1. Add PostgreSQL + PostGIS
2. Add authentication
3. Add real role-based permissions
4. Add Microsoft Graph OAuth for Outlook calendar sync
5. Persist farms, fields, schedules, and weather snapshots
