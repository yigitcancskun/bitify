# Bitify

<p align="left">
  <a href="https://github.com/yigitcancskun/bitify"><img src="https://img.shields.io/badge/GitHub-yigitcancskun%2Fbitify-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub" /></a>
  <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
  <a href="https://bitify-eight.vercel.app"><img src="https://img.shields.io/badge/Live%20demo-000000?style=flat-square&logo=vercel&logoColor=white" alt="Live demo" /></a>
</p>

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
