# Park Ease (Frontend-only Demo)

A modern, professional demo web app for a car parking business called **Park Ease**. Built with **Next.js (App Router)** and **Tailwind CSS**, fully static (no backend). Demo authentication uses LocalStorage and a seed `public/users.txt` file.

## Demo Auth
- Reads seed users from `public/users.txt` on app start.
- New signups are stored in browser LocalStorage.
- Login checks LocalStorage users + seed users. Clearly labeled "Demo Auth".

## Routes
- `/` Landing
- `/login` Login with role choice
- `/signup` Signup with role choice
- `/nest-user` Nest User dashboard (protected)
- `/nest-host` Nest Host dashboard (protected)

## Tech Stack
- Next.js (App Router, TypeScript)
- Tailwind CSS
- No server endpoints. No database.

## Run Locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build
```bash
npm run build
npm start
```

## Demo Credentials
- Role: `nest_user`, Email: `user@demo.com`, Password: `password123`, Name: `Demo User`
- Role: `nest_host`, Email: `host@demo.com`, Password: `password123`, Name: `Demo Host`

## Deploy to Vercel
1. Push this repo to GitHub.
2. Import to Vercel (New Project).
3. Framework detected: Next.js.
4. No env vars required.
5. Deploy.

## Notes
- "Find Parking" CTA scrolls to map section.
- OpenStreetMap iframe used as demo map.
- Toast notifications and loading skeletons included.
- No APIs or secrets required.
