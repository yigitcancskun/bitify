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

<!-- sahne: akis -->

The pictures follow one sample profile, `Demo`, from two photos to a place on a leaderboard. The character and the
profile are illustrative, and the photo steps belong to the original app, which is no longer running.

## 1. Two photos, one avatar

<!-- sahne: avatar -->

The original app asked for a front and a back photo and sent both to an image model through Wiro. The prompt asked it
to keep the body as it is, use a default head instead of the one in the photo, and dress the avatar in black shorts.
Only the front view was generated; the back view is the same fixed image for everyone.

## 2. Three numbers

<!-- sahne: skorlar -->

Muscle, fat and tone were meant to come from a scoring model. The code that calls it is written but never used: the
backend gives every new avatar the same values, 68, 45 and 48. The sample profile in the demo has its own made-up
values, 46, 28 and 41.

## 3. One day ticked off

<!-- sahne: gunluk -->

A check-in changes the numbers by fixed rules, with no photo and no model. In the original backend, a workout with
2 litres of water adds 2 to muscle and 1 to tone, takes 1 off fat and earns 50 XP. The demo only moves the streak and
the daily score chart.

## 4. A place in the list

<!-- sahne: siralama -->

The leaderboard can be sorted by streak, muscle, lower fat or tone. In the demo the other users are made up, and after
today's check-in `Demo` has a 5-day streak and is still fourth.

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
