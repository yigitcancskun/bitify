# Bitify

**A hackathon project that is no longer developed.** The live services behind it are not running.

Bitify turns body photos into a fitness avatar, scores muscle, fat and tone with an AI model, and tracks daily
check-ins with a community leaderboard.

Built with Next.js (frontend), FastAPI (backend), Supabase (database and storage) and Wiro (image and scoring models).

## Demo mode

By default the frontend runs on sample data. It makes no backend or AI calls.
Visitors see a notice, then browse with a ready-made sample profile: no sign-up, password or photo.

```bash
cd frontend
npm install
npm run build && npm start   # http://localhost:5558
```

### Deploy on Vercel

`vercel.json` deploys only the frontend. No environment variables are needed.

## Running the original app

This needs your own Supabase project and Wiro account.

```bash
make install
cp frontend/.env.example frontend/.env.local   # set NEXT_PUBLIC_USE_BACKEND=true
cp backend/.env.example backend/.env           # fill in Supabase and Wiro values
make fe
make be
```

Run `backend/sql/schema.sql` in the Supabase SQL editor, then create the storage buckets `body-uploads` (private)
and `avatar-generations` (public).
