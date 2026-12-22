// Demo mode: the site runs with sample data and never calls the backend.
// It is on unless NEXT_PUBLIC_USE_BACKEND is "true". A separate switch keeps an old
// NEXT_PUBLIC_API_BASE_URL in the hosting settings from turning the backend on.
import type { AppState, AvatarStats, LeaderboardResponse, LeaderboardSort } from "@/lib/api";

export const isDemo = process.env.NEXT_PUBLIC_USE_BACKEND !== "true";

const STATE_KEY = "bitify_demo_state_v2";
const FRONT = "/demo-avatar-front.svg";
const BACK = "/demo-avatar-back.svg";
const STATS: AvatarStats = { muscle: 46, fat: 28, tone: 41 };

const SAMPLE_AVATAR = {
  id: "demo-avatar",
  day_number: 1,
  image_url: FRONT,
  views: { front: FRONT, back: BACK },
  stats: STATS,
  wiro_status: "completed"
};

const RIVALS: Array<{ name: string; streak: number; stats: AvatarStats }> = [
  { name: "Sample_Falcon", streak: 12, stats: { muscle: 61, fat: 19, tone: 58 } },
  { name: "Sample_Otter", streak: 8, stats: { muscle: 52, fat: 24, tone: 47 } },
  { name: "Sample_Lynx", streak: 6, stats: { muscle: 39, fat: 31, tone: 36 } },
  { name: "Sample_Heron", streak: 3, stats: { muscle: 44, fat: 22, tone: 50 } },
  { name: "Sample_Badger", streak: 1, stats: { muscle: 30, fat: 38, tone: 27 } }
];

function isoDate(daysAgo: number) {
  const now = new Date();
  const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysAgo);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`;
}

function initialState(): AppState {
  return {
    // Profile and avatar are filled in already, so visitors skip every setup step.
    profile: {
      id: "demo-user",
      username: "Demo",
      xp: 120,
      level: 2,
      credits: 3,
      streak_count: 4,
      age: 24,
      height_cm: 175,
      weight_kg: 72
    },
    current_avatar: SAMPLE_AVATAR,
    avatar_history: [SAMPLE_AVATAR],
    recent_logs: [1, 2, 3, 4, 6, 7, 9, 12, 15, 18].map((daysAgo) => ({
      id: `demo-log-${daysAgo}`,
      log_date: isoDate(daysAgo),
      workout: daysAgo % 3 !== 0,
      diet: false,
      water_cups: 6 + (daysAgo % 5),
      xp_earned: 20
    }))
  };
}

function load(): AppState {
  const saved = window.localStorage.getItem(STATE_KEY);
  return saved ? (JSON.parse(saved) as AppState) : initialState();
}

function save(state: AppState): AppState {
  window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
  return state;
}

export const demoApi = {
  startSession: () => save(initialState()),
  getState: () => load(),

  completeProfile(input: { age: number; heightCm: number; weightKg: number }): AppState {
    const state = load();
    const profile = { ...state.profile, age: input.age, height_cm: input.heightCm, weight_kg: input.weightKg };
    return save({ ...state, profile });
  },

  generateAvatar() {
    return { mode: "demo", state: load(), avatar_version: SAMPLE_AVATAR };
  },

  submitCheckin(input: { workout: boolean; diet: boolean; waterLiters: number }): AppState {
    const state = load();
    const today = isoDate(0);
    const isFirstToday = !state.recent_logs.some((log) => log.log_date === today);
    const log = {
      id: "demo-log-today",
      log_date: today,
      workout: input.workout,
      diet: input.diet,
      water_cups: Math.round(input.waterLiters * 4),
      xp_earned: 20
    };
    return save({
      ...state,
      profile: { ...state.profile, streak_count: state.profile.streak_count + (isFirstToday ? 1 : 0) },
      recent_logs: [log, ...state.recent_logs.filter((item) => item.log_date !== today)]
    });
  },

  getLeaderboard(sort: LeaderboardSort): LeaderboardResponse {
    const { profile, current_avatar } = load();
    const users = [
      ...RIVALS.map((rival) => ({ ...rival, isCurrent: false })),
      {
        name: profile.username,
        streak: profile.streak_count,
        stats: current_avatar?.stats ?? STATS,
        isCurrent: true
      }
    ];
    const rows = users
      .map((user) => ({ ...user, score: sort === "streak" ? user.streak : user.stats[sort] }))
      .sort((a, b) => (sort === "fat" ? a.score - b.score : b.score - a.score))
      .map((user, index) => ({
        user_id: user.name,
        username: user.name,
        display_name: user.name,
        rank: index + 1,
        is_current_user: user.isCurrent,
        streak_count: user.streak,
        stats: user.stats,
        score: user.score
      }));
    return { sort, rows };
  }
};
