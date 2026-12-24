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

Bitify turns body photos into a fitness avatar, shows muscle, fat and tone as three numbers, and tracks daily
check-ins with a community leaderboard.

Built with Next.js (frontend), FastAPI (backend), Supabase (database and storage) and Wiro (image model).

<p align="center"><img src="assets/readme/akis.gif" width="840" alt="A night arcade. A clothed pixel character feeds a front and a back photo into a machine and a matching avatar appears on its screen. Next to it, a panel titled &quot;sample profile&quot; shows Muscle 46, Fat 28 and Tone 41, five ticked days in a row, and the Demo row on a small leaderboard."></p>

The pictures follow one sample profile, `Demo`, from two photos to a place on a leaderboard. The character and the
profile are illustrative, and the photo steps belong to the original app, which is no longer running.

## 1. Two photos, one avatar

<p align="center"><img src="assets/readme/avatar.gif" width="840" alt="A front photo and a back photo go into an image model together with a default head. The plain background is removed and a clothed front-view avatar remains. The back view next to it is a fixed image taken from a shelf."></p>

The original app asked for a front and a back photo and sent both to an image model through Wiro. The prompt asked it
to keep the body as it is, use a default head instead of the one in the photo, and dress the avatar in black shorts.
Only the front view was generated; the back view is the same fixed image for everyone.

The three numbers next to the avatar were meant to come from a scoring model, but the code that calls it is never used:
the backend gives every new avatar the same values, 68, 45 and 48. The sample profile in the demo has its own made-up
values, 46, 28 and 41.

## 2. One day ticked off

<p align="center"><img src="assets/readme/gunluk.gif" width="840" alt="In the Log today panel a workout is ticked, water stands at 2.00 L and Nutrition is locked. After Check in, four slips appear: Muscle +2, Fat -1, Tone +1, +50 XP. The streak goes from 4 to 5 and the daily score is 80. The character's body does not change."></p>

A check-in changes the numbers by fixed rules, with no photo and no model. In the original backend, a workout with
2 litres of water adds 2 to muscle and 1 to tone, takes 1 off fat and earns 50 XP. The demo only moves the streak and
the daily score chart. The score of 80 is 40 for the workout, 10 for the water and a fixed 30 for nutrition, which
cannot be logged.

## 3. A place in the list

<p align="center"><img src="assets/readme/siralama.gif" width="840" alt="A leaderboard sorted by streak: Sample_Falcon 12, Sample_Otter 8, Sample_Lynx 6, Demo, Sample_Heron 3, Sample_Badger 1. Demo goes from 4 to 5 days and stays in fourth place. A line below says the sample users are made up."></p>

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
