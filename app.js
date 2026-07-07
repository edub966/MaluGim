const STORAGE_KEY = "malugim.v3";

const tabs = [
  ["dashboard", "Dashboard", "Home"],
  ["today", "Today's Workout", "Lift"],
  ["split", "Weekly Split", "Week"],
  ["progress", "Progress", "Graph"],
  ["nutrition", "Nutrition", "Fuel"],
  ["library", "Exercise Library", "Find"],
  ["settings", "Settings", "Set"]
];

const defaultSplit = [
  {
    day: "Day 1",
    title: "Lower A: Heavy Glute + Quad",
    cardio: "15-20 min StairMaster",
    exercises: [
      ex("Barbell Hip Thrust", "4x6-8 @ 1-2 RIR", "glutes", "Brace ribs down, chin tucked, pause at full lockout.", "Glute bridge machine", "lower"),
      ex("Romanian Deadlift", "3x6-8 @ 1-2 RIR", "hamstrings, glutes", "Soft knees, push hips back, keep lats tight.", "Dumbbell RDL", "lower"),
      ex("Bulgarian Split Squat", "3x8-10 each leg @ 1-2 RIR", "glutes, quads", "Slight forward lean, front heel heavy, controlled depth.", "Reverse lunge", "lower"),
      ex("Leg Press, feet high/wide", "3x8-10 @ 1-2 RIR", "glutes, quads", "Drive through heels, keep hips planted.", "Goblet squat", "lower"),
      ex("Cable Kickbacks", "2x10-12 @ 1 RIR", "glutes", "Small range, squeeze glute, avoid arching low back.", "Banded kickbacks", "isolation"),
      ex("Abduction Machine", "2x12-15 @ 0-1 RIR", "glute medius", "Lean slightly forward, slow reps, no bouncing.", "Banded seated abductions", "isolation")
    ]
  },
  {
    day: "Day 2",
    title: "Upper A",
    cardio: "15-20 min incline treadmill",
    exercises: [
      ex("Lat Pulldown", "3x6-8 @ 1-2 RIR", "back", "Pull elbows to ribs and keep shoulders away from ears.", "Assisted pulldown", "upper"),
      ex("Chest Supported Row", "3x8-10 @ 1-2 RIR", "back", "Pause with shoulder blades squeezed.", "Seated cable row", "upper"),
      ex("Dumbbell Shoulder Press", "2x6-8 @ 1-2 RIR", "shoulders", "Stack wrists over elbows, stop before shrugging.", "Machine shoulder press", "upper"),
      ex("Cable Lateral Raises", "2x10-12 @ 1 RIR", "shoulders", "Lead with elbows, stop around shoulder height.", "Dumbbell lateral raise", "isolation"),
      ex("Face Pulls", "2x10-12 @ 1 RIR", "rear delts, upper back", "Pull toward forehead with elbows high.", "Band pull-aparts", "isolation"),
      ex("Incline Dumbbell Press", "2x8-10 @ 1-2 RIR", "chest", "Shoulders pinned back, controlled lower.", "Machine chest press", "upper"),
      ex("Hanging Knee Raises or Reverse Crunches", "3x8-12 @ 1-2 RIR", "core", "Curl pelvis up, avoid swinging.", "Dead bugs", "isolation")
    ]
  },
  {
    day: "Day 3",
    title: "Lower B: Glute/Hamstrings",
    cardio: "15-20 min StairMaster",
    exercises: [
      ex("Dumbbell Romanian Deadlift", "3x8-10 @ 1-2 RIR", "hamstrings, glutes", "Hinge from hips and keep the weight close.", "Cable pull-through", "lower"),
      ex("Smith Machine Reverse Lunges", "3x8-10 each leg @ 1-2 RIR", "glutes, quads", "Step back long, front shin mostly vertical.", "Bodyweight reverse lunge", "lower"),
      ex("Glute-Focused Back Extensions", "3x10-12 @ 1 RIR", "glutes, hamstrings", "Round upper back slightly and squeeze through glutes.", "45-degree hip extension", "lower"),
      ex("Seated Hamstring Curl", "3x10-12 @ 1 RIR", "hamstrings", "Full curl, slow return, hips down.", "Stability ball curl", "isolation"),
      ex("Hip Thrust, lighter", "3x8-10 @ 1-2 RIR", "glutes", "Smooth reps, full lockout, ribs down.", "Dumbbell hip thrust", "lower"),
      ex("Cable Kickbacks", "2x12-15 @ 0-1 RIR", "glutes", "Keep hips square and finish with a squeeze.", "Banded kickbacks", "isolation")
    ]
  },
  {
    day: "Day 4",
    title: "Upper B + Core",
    cardio: "15-20 min incline treadmill",
    exercises: [
      ex("Assisted Pull-Ups or Lat Pulldown", "3x6-8 @ 1-2 RIR", "back", "Start by pulling shoulder blades down.", "Lat pulldown", "upper"),
      ex("Seated Cable Row", "3x8-10 @ 1-2 RIR", "back", "Keep torso still and squeeze mid-back.", "Chest supported row", "upper"),
      ex("Machine Chest Press", "2x8-10 @ 1-2 RIR", "chest", "Press without shrugging, control the return.", "Incline push-up", "upper"),
      ex("Lateral Raises", "2x10-12 @ 1 RIR", "shoulders", "Use light weight and steady tempo.", "Cable lateral raise", "isolation"),
      ex("Bicep Curl", "2x8-10 @ 1 RIR", "arms", "Elbows stay still, no swinging.", "Cable curl", "isolation"),
      ex("Rope Triceps Pushdown", "2x8-10 @ 1 RIR", "arms", "Pin elbows at sides and spread rope at bottom.", "Band pushdown", "isolation"),
      ex("Plank", "3x8-12 slow breaths @ 1-2 RIR", "core", "Squeeze glutes, ribs down, breathe.", "Incline plank", "isolation"),
      ex("Dead Bugs", "3x8-10 each side @ 1-2 RIR", "core", "Low back stays gently pressed down.", "Heel taps", "isolation")
    ]
  },
  {
    day: "Day 5",
    title: "Lower C: Glute Pump",
    cardio: "20-30 min StairMaster",
    exercises: [
      ex("Hip Thrust", "3x8-10 @ 1-2 RIR", "glutes", "Controlled reps and hard lockout squeeze.", "Glute bridge", "lower"),
      ex("Goblet Squat", "3x8-10 @ 1-2 RIR", "quads, glutes", "Sit between hips, chest tall, knees track toes.", "Box squat", "lower"),
      ex("Walking Lunges", "2x10-12 each leg @ 1-2 RIR", "glutes, quads", "Long stride, steady balance, push the floor away.", "Static split squat", "lower"),
      ex("Leg Press", "3x10-12 @ 1-2 RIR", "glutes, quads", "Smooth depth, no knee lockout slam.", "Goblet squat", "lower"),
      ex("Abduction Machine", "3x12-15 @ 0-1 RIR", "glute medius", "No bouncing, pause open.", "Banded abductions", "isolation"),
      ex("Cable Kickbacks", "2x12-15 @ 0-1 RIR", "glutes", "Light and precise, hips square.", "Quadruped kickbacks", "isolation")
    ]
  }
];

const libraryExtras = [
  lib("StairMaster", "cardio", "glutes, calves, heart", "Stand tall, light hands, steady pace.", "Leaning heavily on rails.", "Incline treadmill"),
  lib("Incline Treadmill", "cardio", "heart, calves, glutes", "Use a pace you can sustain while breathing deeper.", "Holding rails the whole time.", "Flat treadmill walk"),
  lib("Dead Bug", "core", "deep core", "Move slowly and keep ribs stacked.", "Arching low back.", "Heel taps")
];

function ex(name, target, muscles, cues, sub, kind) {
  return { id: slug(name), name, target, muscles, cues, sub, kind };
}

function lib(name, category, muscles, cues, mistakes, sub) {
  return { id: slug(name), name, category, muscles, cues, mistakes, sub };
}

function slug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function todayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function offsetDateKey(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return todayKey(d);
}

function weekKey(date = new Date()) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return todayKey(d);
}

function defaultState() {
  return {
    user: {
      name: "Malu",
      proteinGoal: 120,
      calorieTarget: 2100,
      waterGoal: 90,
      cardio: "StairMaster",
      bodyweight: "",
      focus: "Grow glutes, keep waist tight, gain strength and cardio"
    },
    split: structuredClone(defaultSplit),
    logs: {},
    nutrition: {},
    cycleEvents: {},
    checkins: [],
    activeTab: "dashboard"
  };
}

let state = loadState();
const view = document.querySelector("#view");

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return defaultState();
  try {
    const loaded = { ...defaultState(), ...JSON.parse(saved) };
    loaded.cycleEvents ||= {};
    loaded.nutrition ||= {};
    if (loaded.user?.name === "Maya") loaded.user.name = "Malu";
    if (loaded.user && loaded.user.bodyweight === 148) loaded.user.bodyweight = "";
    if (loaded.split?.[0]?.day === "Monday") loaded.split = structuredClone(defaultSplit);
    const hasOnlyStarterNutrition = Object.keys(loaded.logs || {}).length === 0
      && Object.values(loaded.nutrition || {}).some(day => day?.notes === "Solid start." || Number(day?.protein) === 118);
    if (hasOnlyStarterNutrition) loaded.nutrition = {};
    return loaded;
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getTodayWorkout() {
  const event = state.cycleEvents[todayKey()];
  if (event?.type === "rest") return null;
  if (event?.type === "workout") return state.split[event.workoutIndex] || state.split[0];
  const status = cycleStatus(offsetDateKey(-1));
  return state.split[status.index] || state.split[0];
}

function cycleStatus(date = todayKey()) {
  const entries = Object.entries(state.cycleEvents || {})
    .filter(([key]) => key <= date)
    .sort(([a], [b]) => a.localeCompare(b));
  let workouts = 0;
  let rests = 0;
  for (const [, event] of entries) {
    if (event.type === "workout") workouts += 1;
    if (event.type === "rest") rests += 1;
    if (workouts >= state.split.length) {
      workouts = 0;
      rests = 0;
    }
  }
  return { index: workouts, completedInCycle: workouts, restDaysUsed: rests, restDaysLeft: Math.max(0, 2 - rests) };
}

function currentWorkoutEvent() {
  return state.cycleEvents[todayKey()] || null;
}

function markRestDay() {
  const key = todayKey();
  const status = cycleStatus(key);
  if (status.restDaysLeft <= 0 || state.cycleEvents[key]?.type === "workout") return;
  state.cycleEvents[key] = { type: "rest" };
  saveState();
  render();
}

function markWorkoutDay() {
  const key = todayKey();
  if (!state.cycleEvents[key]) {
    state.cycleEvents[key] = { type: "workout", workoutIndex: cycleStatus(offsetDateKey(-1)).index };
  }
}

function getWorkoutLog(day = todayKey()) {
  state.logs[day] ||= {};
  return state.logs[day];
}

function parseTarget(target) {
  const sets = Number((target.match(/^(\d+)/) || [0, 3])[1]);
  const reps = target.match(/x(\d+)(?:-(\d+))?/i);
  const min = reps ? Number(reps[1]) : 8;
  const max = reps ? Number(reps[2] || reps[1]) : min;
  return { sets, min, max };
}

function recentExerciseLogs(exerciseId) {
  return Object.values(state.logs)
    .flatMap(day => Object.entries(day).map(([id, log]) => ({ id, ...log })))
    .filter(log => log.id === exerciseId && log.completed)
    .slice(-8);
}

function recommendationFor(exercise, log) {
  if (!log || !log.completed) return "Log sets to get a next-weight suggestion.";
  const target = parseTarget(exercise.target);
  const reps = (log.sets || []).map(s => Number(s.reps || 0));
  const weights = (log.sets || []).map(s => Number(s.weight || 0)).filter(Boolean);
  const allTop = reps.length >= target.sets && reps.every(rep => rep >= target.max);
  const inRange = reps.some(Boolean) && reps.every(rep => rep >= target.min);
  const hardStreak = recentExerciseLogs(exercise.id).slice(-3).filter(item => item.difficulty === "Hard").length >= 3;
  if (hardStreak) return "Three hard sessions in a row. Deload or trim one set next time.";
  const lastWeight = weights.at(-1) || 0;
  if (allTop && ["Easy", "Good"].includes(log.difficulty)) {
    const jump = exercise.kind === "lower" && log.difficulty === "Easy" ? 10 : 5;
    return `Next time: try ${lastWeight ? `${lastWeight + jump} lb` : `+${jump} lb`} if form stayed clean.`;
  }
  if (inRange && log.difficulty !== "Hard") return "Next time: repeat this weight and make reps cleaner.";
  return "Next time: keep or lower weight and make form the win.";
}

function renderNav() {
  const html = tabs.map(([id, label, icon]) => `
    <button class="nav-button ${state.activeTab === id ? "active" : ""}" data-tab="${id}" type="button">
      <span>${icon}</span>${label}
    </button>
  `).join("");
  document.querySelector(".bottom-nav").innerHTML = html;
  document.querySelector(".desktop-nav").innerHTML = html;
  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeTab = btn.dataset.tab;
      saveState();
      render();
    });
  });
}

function render() {
  renderNav();
  const title = tabs.find(tab => tab[0] === state.activeTab)?.[1] || "Dashboard";
  document.querySelector("#pageTitle").textContent = title;
  document.querySelector("#todayLabel").textContent = new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
  const routes = { dashboard, today, split, progress, nutrition, library, settings };
  view.innerHTML = routes[state.activeTab]();
  bindCurrentView();
}

function weekDates() {
  const start = new Date(weekKey());
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return todayKey(d);
  });
}

function weekStats() {
  const days = weekDates();
  const completedWorkouts = days.filter(day => Object.values(state.logs[day] || {}).some(log => log.completed)).length;
  const gluteSets = days.reduce((sum, day) => {
    const workoutIndex = state.cycleEvents[day]?.workoutIndex ?? 0;
    const workout = state.split[workoutIndex];
    if (!workout) return sum;
    return sum + workout.exercises.filter(item => item.muscles.includes("glute") && state.logs[day]?.[item.id]?.completed)
      .reduce((sets, item) => sets + parseTarget(item.target).sets, 0);
  }, 0);
  const cardio = days.reduce((sum, day) => sum + Number(state.logs[day]?.cardioMinutes || 0), 0);
  const proteins = days.map(day => Number(state.nutrition[day]?.protein || 0)).filter(Boolean);
  const avgProtein = proteins.length ? Math.round(proteins.reduce((a, b) => a + b, 0) / proteins.length) : 0;
  return { completedWorkouts, workoutGoal: state.split.length, gluteSets, cardio, avgProtein, hasProtein: proteins.length > 0 };
}

function dashboard() {
  const workout = getTodayWorkout();
  const stats = weekStats();
  const status = cycleStatus();
  const event = currentWorkoutEvent();
  const completionPct = Math.round((stats.completedWorkouts / stats.workoutGoal) * 100);
  return `
    <div class="grid two-col">
      <section class="card hero-card">
        <p class="eyebrow">Welcome back, ${state.user.name}</p>
        <h2>${event?.type === "rest" ? "Rest day locked in" : workout.title}</h2>
        <p class="muted">${event?.type === "rest" ? "Today is recovery. The next workout waits for tomorrow." : `${workout.day} of 5: ${workout.exercises.length} moves plus ${workout.cardio}`}</p>
        <div class="button-row">
          <button class="primary-button" data-go="today" type="button">${event?.type === "rest" ? "Preview next workout" : "Start workout"}</button>
          <button class="ghost-button" data-go="nutrition" type="button">Log nutrition</button>
          ${event ? "" : `<button class="ghost-button" data-rest-day type="button" ${status.restDaysLeft <= 0 ? "disabled" : ""}>Rest day (${status.restDaysLeft} left)</button>`}
        </div>
      </section>
      <section class="card">
        <p class="eyebrow">Split flow</p>
        <h2>${status.completedInCycle}/5 workouts complete</h2>
        <p class="muted">This is a flexible five-workout cycle. Use up to two rest days anywhere, then the next training day picks up where you left off.</p>
        <div class="progress-track"><div class="progress-fill" style="--value:${(status.completedInCycle / state.split.length) * 100}%"></div></div>
        <p class="muted">${status.restDaysLeft} rest day${status.restDaysLeft === 1 ? "" : "s"} left in this split</p>
      </section>
    </div>
    <div class="grid metrics-grid">
      ${metric("Completion", `${completionPct}%`, "Training consistency")}
      ${metric("Glute sets", stats.gluteSets, "Completed this week")}
      ${metric("Cardio", `${stats.cardio} min`, "Completed this week")}
      ${metric("Avg protein", stats.hasProtein ? `${stats.avgProtein}g` : "Log first", `Goal ${state.user.proteinGoal}g`)}
    </div>
    <div class="grid two-col">
      <section class="card">
        <h2>Recent strength PRs</h2>
        <ul class="line-list">${["barbell-hip-thrust", "romanian-deadlift", "bulgarian-split-squat"].map(prLine).join("")}</ul>
      </section>
      <section class="card">
        <h2>Badges</h2>
        <div class="badge-row">${badges(stats).join("") || `<p class="empty">No badges yet. They will show up after you earn them.</p>`}</div>
      </section>
    </div>
  `;
}

function metric(label, value, hint) {
  return `<section class="card metric"><span class="muted">${label}</span><span class="metric-value">${value}</span><small>${hint}</small></section>`;
}

function badges(stats) {
  const todayNut = state.nutrition[todayKey()] || {};
  return [
    ["Protein Goal Hit", Number(todayNut.protein || 0) >= state.user.proteinGoal],
    ["Glute Day Complete", Object.values(getWorkoutLog()).some(log => log.completed)],
    ["5 Workouts This Week", stats.completedWorkouts >= 5]
  ].filter(([, earned]) => earned).map(([label]) => `<span class="badge earned">${label}</span>`);
}

function prLine(id) {
  const best = Object.values(state.logs).flatMap(day => Object.entries(day))
    .filter(([key, log]) => key === id && log.completed)
    .flatMap(([, log]) => log.sets || [])
    .reduce((max, set) => Math.max(max, Number(set.weight || 0)), 0);
  const label = id.split("-").map(w => w[0].toUpperCase() + w.slice(1)).join(" ");
  return `<li><span>${label}</span><strong>${best ? `${best} lb` : "No PR yet"}</strong></li>`;
}

function today() {
  const workout = getTodayWorkout();
  if (!workout) {
    const next = state.split[cycleStatus().index] || state.split[0];
    return `
      <section class="card">
        <p class="eyebrow">Rest day</p>
        <h2>Recovery is the workout today.</h2>
        <p class="muted">The next training day is still ${next.title}. It will show automatically tomorrow.</p>
      </section>
    `;
  }
  const log = getWorkoutLog();
  return `
    <div class="grid two-col">
      <section class="card">
        <p class="eyebrow">${workout.day}</p>
        <h2>${workout.title}</h2>
        <p class="muted">${workout.cardio}</p>
        <label>Cardio minutes completed <input data-cardio type="number" min="0" value="${log.cardioMinutes || ""}" placeholder="20"></label>
      </section>
      <section class="card">
        <h2>Session focus</h2>
        <p class="muted">Use weights that leave 1-3 reps in reserve. The app will nudge your next weight after you log sets and difficulty.</p>
      </section>
    </div>
    <div class="grid">${workout.exercises.map(exerciseCard).join("")}</div>
  `;
}

function exerciseCard(exercise) {
  const log = getWorkoutLog()[exercise.id] || {};
  const active = activeExercise(exercise, log);
  const target = parseTarget(active.target);
  const sets = Array.from({ length: target.sets }, (_, i) => (log.sets || [])[i] || {});
  return `
    <article class="card exercise-card" data-exercise="${exercise.id}">
      <div class="exercise-head">
        <div>
          <h3>${active.name}</h3>
          <div class="chip-row">
            <span class="chip">${active.target}</span>
            <span class="chip">${active.muscles}</span>
            ${log.substituted ? `<span class="chip">Substituted</span>` : ""}
          </div>
        </div>
        <input class="complete-toggle" type="checkbox" ${log.completed ? "checked" : ""} aria-label="Complete ${active.name}">
      </div>
      <p class="muted">${active.cues}</p>
      <div class="set-grid">
        ${sets.map((set, i) => `
          <label>Set ${i + 1} weight <input data-set="${i}" data-field="weight" type="number" min="0" value="${set.weight || ""}" placeholder="lb"></label>
          <label>Set ${i + 1} reps <input data-set="${i}" data-field="reps" type="number" min="0" value="${set.reps || ""}" placeholder="${target.min}-${target.max}"></label>
        `).join("")}
      </div>
      <label>Difficulty
        <select class="difficulty">
          ${["Easy", "Good", "Hard"].map(level => `<option ${log.difficulty === level ? "selected" : ""}>${level}</option>`).join("")}
        </select>
      </label>
      <label>Notes <textarea class="exercise-notes" rows="2" placeholder="Form, setup, confidence...">${log.notes || ""}</textarea></label>
      <div class="badge-row">
        <button class="badge sub-toggle" type="button">${log.substituted ? `Original: ${exercise.name}` : `Sub: ${exercise.sub}`}</button>
        <a class="badge" target="_blank" rel="noreferrer" href="https://www.youtube.com/results?search_query=${encodeURIComponent(active.name + " tutorial form")}">Tutorial</a>
      </div>
      <strong>${recommendationFor(active, log)}</strong>
    </article>
  `;
}

function activeExercise(exercise, log = {}) {
  if (!log.substituted) return exercise;
  return {
    ...exercise,
    name: exercise.sub,
    id: exercise.id,
    cues: `Beginner-friendly swap for ${exercise.name}. Keep the same target reps, move slowly, and stop before form breaks.`,
    sub: exercise.name
  };
}

function split() {
  return `
    <div class="card">
      <div class="button-row">
        <button class="primary-button" data-save-split type="button">Save split edits</button>
        <button class="ghost-button" data-reset-split type="button">Reset default split</button>
      </div>
    </div>
    <div class="grid">${state.split.map((day, dayIndex) => `
      <section class="card split-day" data-day-index="${dayIndex}">
        <label>Day <input data-day-field="day" value="${day.day}"></label>
        <label>Workout title <input data-day-field="title" value="${day.title}"></label>
        <label>Cardio <input data-day-field="cardio" value="${day.cardio}"></label>
        ${day.exercises.map((item, exIndex) => `
          <div class="split-row" data-ex-index="${exIndex}">
            <label>Exercise <input data-ex-field="name" value="${item.name}"></label>
            <label>Sets/reps <input data-ex-field="target" value="${item.target}"></label>
            <label>Muscles <input data-ex-field="muscles" value="${item.muscles}"></label>
          </div>
        `).join("")}
      </section>
    `).join("")}</div>
  `;
}

function nutrition() {
  const key = todayKey();
  const data = state.nutrition[key] ||= {};
  const stats = nutritionStats();
  const proteinPct = Math.min(100, Math.round((Number(data.protein || 0) / state.user.proteinGoal) * 100));
  return `
    <div class="grid two-col">
      <section class="card">
        <h2>Meal macro helper</h2>
        <p class="muted">Type meals like "Greek yogurt with berries, tofu rice bowl, protein shake." This is a rough estimate to make tracking easier, not lab-accurate nutrition math.</p>
        <label>What did you eat today?
          <textarea data-meal-text rows="5" placeholder="Breakfast, lunch, dinner, snacks...">${data.mealText || ""}</textarea>
        </label>
        <div class="button-row meal-actions">
          <button class="primary-button" data-estimate-macros type="button">Estimate macros</button>
          <button class="ghost-button" data-clear-meals type="button">Clear meals</button>
        </div>
        <div class="grid three-col">
          ${nutInput("calories", "Estimated calories", data.calories)}
          ${nutInput("protein", "Protein (g)", data.protein)}
          ${nutInput("carbs", "Carbs (g)", data.carbs)}
          ${nutInput("fat", "Fat (g)", data.fat)}
          ${nutInput("water", "Water (oz)", data.water)}
          ${nutInput("bodyweight", "Bodyweight", data.bodyweight)}
        </div>
        <details class="help-box">
          <summary>What are waist and glute/hip numbers?</summary>
          <p class="muted">Waist is a tape measure around the narrowest part of your torso. Glute/hip is around the fullest part of your butt/hips. They are useful only as slow trend checks, not daily judgments.</p>
          <div class="grid two-col">
            ${nutInput("waist", "Waist measurement", data.waist)}
            ${nutInput("hips", "Glute/hip measurement", data.hips)}
          </div>
        </details>
        <label>Notes <textarea data-nutrition="notes" rows="3">${data.notes || ""}</textarea></label>
      </section>
      <section class="card fuel-card">
        <h2>Fuel status</h2>
        <div class="progress-track"><div class="progress-fill" style="--value:${proteinPct}%"></div></div>
        <p><strong>${data.protein || 0}g</strong> of ${state.user.proteinGoal}g protein</p>
        <ul class="line-list">
          <li><span>Calorie total</span><strong>${data.calories || 0}</strong></li>
          <li><span>Weekly avg protein</span><strong>${stats.avgProtein}g</strong></li>
          <li><span>Weekly avg bodyweight</span><strong>${stats.avgWeight || "No data"}</strong></li>
          <li><span>Protein streak</span><strong>${stats.streak} days</strong></li>
        </ul>
        <p class="muted">${nutritionFeedback(stats)}</p>
      </section>
    </div>
    <div class="grid two-col">
      <section class="card">
        <h2>Vegetarian protein plan</h2>
        <p class="muted">Best default: 25-35g protein at 3-4 feedings. Use dairy/eggs if you eat them, plus soy, seitan, lentils, beans, and a protein shake when life is busy.</p>
        <ul class="line-list">
          ${mealIdeas().map(item => `<li><span>${item.name}</span><strong>${item.macros}</strong></li>`).join("")}
        </ul>
      </section>
      <section class="card">
        <h2>Easy day template</h2>
        <ul class="line-list">
          <li><span>Breakfast</span><strong>Greek yogurt bowl or tofu scramble</strong></li>
          <li><span>Lunch</span><strong>Tofu/tempeh rice bowl</strong></li>
          <li><span>Snack</span><strong>Protein shake + fruit</strong></li>
          <li><span>Dinner</span><strong>Lentil pasta or seitan tacos</strong></li>
        </ul>
      </section>
    </div>
  `;
}

function nutInput(key, label, value) {
  return `<label>${label}<input data-nutrition="${key}" type="number" step="0.1" value="${value || ""}"></label>`;
}

function nutritionStats() {
  const days = weekDates();
  const proteins = days.map(day => Number(state.nutrition[day]?.protein || 0)).filter(Boolean);
  const weights = days.map(day => Number(state.nutrition[day]?.bodyweight || 0)).filter(Boolean);
  let streak = 0;
  for (const day of Object.keys(state.nutrition).sort().reverse()) {
    if (Number(state.nutrition[day].protein || 0) >= state.user.proteinGoal) streak++;
    else break;
  }
  return {
    avgProtein: proteins.length ? Math.round(proteins.reduce((a, b) => a + b, 0) / proteins.length) : 0,
    avgWeight: weights.length ? (weights.reduce((a, b) => a + b, 0) / weights.length).toFixed(1) : "",
    streak
  };
}

function nutritionFeedback(stats) {
  const entries = Object.entries(state.nutrition).sort();
  const latest = entries.at(-1)?.[1] || {};
  const prior = entries.at(-4)?.[1] || {};
  if (stats.avgProtein && stats.avgProtein < 100) return "Protein is likely too low for optimal glute growth. Add one vegetarian protein anchor: Greek yogurt, eggs, tofu, tempeh, seitan, lentils, edamame, or a shake.";
  if (!stats.avgProtein) return "Log meals or estimate macros once, then this feedback will get useful.";
  if (prior.bodyweight && latest.bodyweight < prior.bodyweight) return "Bodyweight is trending down. Since glute growth is the priority, consider a small calorie increase.";
  if (prior.waist && latest.waist - prior.waist > 1) return "Waist is rising quickly. Reduce the surplus slightly and keep protein high.";
  if (stats.avgProtein >= state.user.proteinGoal && weekStats().completedWorkouts >= 3) return "Protein and training are lining up. Keep going before making big changes.";
  return "Keep logging a few more days so the feedback can get smarter.";
}

function mealIdeas() {
  return [
    { name: "Greek yogurt + protein granola + berries", macros: "35g protein" },
    { name: "Tofu rice bowl with edamame", macros: "35-45g protein" },
    { name: "Seitan tacos with beans", macros: "40g protein" },
    { name: "Lentil pasta with cottage cheese sauce", macros: "35g protein" },
    { name: "Protein shake with soy milk", macros: "30-40g protein" },
    { name: "Eggs + egg whites + avocado toast", macros: "30g protein" }
  ];
}

const macroDictionary = [
  ["greek yogurt", 150, 20, 10, 0],
  ["yogurt", 130, 15, 12, 2],
  ["protein shake", 180, 30, 8, 3],
  ["protein powder", 120, 24, 3, 2],
  ["soy milk", 90, 8, 4, 4],
  ["tofu", 220, 24, 6, 14],
  ["tempeh", 320, 34, 16, 18],
  ["seitan", 180, 36, 8, 2],
  ["lentil", 230, 18, 40, 1],
  ["beans", 220, 14, 38, 1],
  ["chickpea", 220, 12, 36, 4],
  ["edamame", 190, 18, 14, 8],
  ["egg", 140, 12, 1, 10],
  ["egg whites", 120, 26, 2, 0],
  ["cottage cheese", 180, 25, 8, 5],
  ["rice", 210, 4, 45, 0],
  ["oats", 180, 6, 32, 4],
  ["pasta", 330, 14, 64, 2],
  ["avocado", 120, 2, 6, 11],
  ["peanut butter", 190, 8, 7, 16],
  ["nuts", 180, 6, 6, 15],
  ["cheese", 110, 7, 1, 9],
  ["berries", 70, 1, 17, 0],
  ["banana", 105, 1, 27, 0]
];

function estimateMacros(text) {
  const lower = text.toLowerCase();
  const totals = { calories: 0, protein: 0, carbs: 0, fat: 0 };
  macroDictionary.forEach(([term, calories, protein, carbs, fat]) => {
    const matches = lower.split(term).length - 1;
    if (matches > 0) {
      totals.calories += calories * matches;
      totals.protein += protein * matches;
      totals.carbs += carbs * matches;
      totals.fat += fat * matches;
    }
  });
  return totals;
}

function progress() {
  const days = Object.keys(state.nutrition).sort().slice(-7);
  const protein = days.map(day => Number(state.nutrition[day]?.protein || 0));
  const weight = days.map(day => Number(state.nutrition[day]?.bodyweight || 0));
  const waist = days.map(day => Number(state.nutrition[day]?.waist || 0));
  const hips = days.map(day => Number(state.nutrition[day]?.hips || 0));
  const cardioDays = weekDates();
  const cardio = cardioDays.map(day => Number(state.logs[day]?.cardioMinutes || 0));
  return `
    <div class="grid two-col">
      ${chartCard("Workout completion", weekDates().map(day => Object.values(state.logs[day] || {}).some(log => log.completed) ? 1 : 0), ["M","T","W","T","F","S","S"])}
      ${chartCard("Cardio minutes", cardio, ["M","T","W","T","F","S","S"])}
      ${chartCard("Protein average", protein, days.map(d => d.slice(5)))}
      ${chartCard("Bodyweight trend", weight, days.map(d => d.slice(5)))}
      ${chartCard("Waist trend", waist, days.map(d => d.slice(5)))}
      ${chartCard("Glute/hip trend", hips, days.map(d => d.slice(5)))}
    </div>
    <section class="card">
      <h2>Best logged weights</h2>
      <ul class="line-list">${state.split.flatMap(day => day.exercises).slice(0, 10).map(item => prLine(item.id)).join("")}</ul>
    </section>
    <section class="card">
      <h2>About waist and glute graphs</h2>
      <p class="muted">They are useful when measured the same way every 2-4 weeks. Waist helps show whether the calorie surplus is getting too aggressive. Glute/hip helps show whether lower-body size is moving up over time. Daily changes are mostly noise, so the app treats them as slow trend signals.</p>
    </section>
  `;
}

function chartCard(title, values, labels) {
  const max = Math.max(...values, 1);
  return `<section class="card"><h2>${title}</h2><div class="chart">${values.map((value, i) => `<div class="bar" title="${value}" style="height:${Math.max(8, (value / max) * 130)}px"><span>${labels[i] || ""}</span></div>`).join("")}</div></section>`;
}

function library() {
  const all = [...state.split.flatMap(day => day.exercises).map(item => lib(item.name, firstCategory(item), item.muscles, item.cues, "Rushing reps or using load before control.", item.sub)), ...libraryExtras];
  return `
    <section class="card library-toolbar">
      <input data-library-search placeholder="Search exercises, muscles, cues...">
      <select data-library-filter>
        <option value="">All categories</option>
        ${["glutes", "quads", "hamstrings", "back", "shoulders", "chest", "arms", "core", "cardio"].map(cat => `<option>${cat}</option>`).join("")}
      </select>
    </section>
    <div class="grid three-col" id="libraryResults">${all.map(libraryCard).join("")}</div>
  `;
}

function firstCategory(item) {
  return ["glutes", "quads", "hamstrings", "back", "shoulders", "chest", "arms", "core"].find(cat => item.muscles.includes(cat.replace("hamstrings", "hamstring"))) || "glutes";
}

function libraryCard(item) {
  return `<article class="card compact library-card" data-category="${item.category}" data-search="${`${item.name} ${item.muscles} ${item.cues}`.toLowerCase()}">
    <span class="badge">${item.category}</span>
    <h3>${item.name}</h3>
    <p class="muted"><strong>Targets:</strong> ${item.muscles}</p>
    <p class="muted">${item.cues}</p>
    <p class="muted"><strong>Avoid:</strong> ${item.mistakes}</p>
    <div class="badge-row">
      <span class="badge">Sub: ${item.sub}</span>
      <a class="badge" target="_blank" rel="noreferrer" href="https://www.youtube.com/results?search_query=${encodeURIComponent(item.name + " tutorial form")}">YouTube</a>
    </div>
  </article>`;
}

function settings() {
  return `
    <div class="grid two-col">
      <section class="card">
        <h2>Profile and goals</h2>
        <div class="grid">
          ${settingInput("name", "Name", state.user.name, "text")}
          ${settingInput("proteinGoal", "Protein goal (g)", state.user.proteinGoal)}
          ${settingInput("calorieTarget", "Calorie target", state.user.calorieTarget)}
          ${settingInput("waterGoal", "Water goal (oz)", state.user.waterGoal)}
          ${settingInput("cardio", "Preferred cardio", state.user.cardio, "text")}
          ${settingInput("bodyweight", "Current bodyweight", state.user.bodyweight)}
          ${settingInput("focus", "Goal focus", state.user.focus, "text")}
        </div>
      </section>
      <section class="card">
        <h2>Data</h2>
        <p class="muted">Export a JSON backup or import one when moving devices.</p>
        <div class="button-row">
          <button class="primary-button" data-export type="button">Export JSON</button>
          <label class="ghost-button" style="display:inline-flex;align-items:center">Import JSON<input data-import type="file" accept="application/json" hidden></label>
          <button class="danger-button" data-reset-all type="button">Reset all data</button>
        </div>
      </section>
    </div>
  `;
}

function settingInput(key, label, value, type = "number") {
  return `<label>${label}<input data-setting="${key}" type="${type}" value="${value || ""}"></label>`;
}

function bindCurrentView() {
  document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => {
    state.activeTab = btn.dataset.go;
    saveState();
    render();
  }));
  document.querySelector("[data-rest-day]")?.addEventListener("click", markRestDay);
  document.querySelectorAll(".exercise-card").forEach(card => bindExercise(card));
  document.querySelector("[data-cardio]")?.addEventListener("input", event => {
    getWorkoutLog().cardioMinutes = event.target.value;
    saveState();
  });
  document.querySelectorAll("[data-nutrition]").forEach(input => input.addEventListener("input", event => {
    const key = event.target.dataset.nutrition;
    state.nutrition[todayKey()] ||= {};
    state.nutrition[todayKey()][key] = event.target.type === "number" ? Number(event.target.value) : event.target.value;
    saveState();
    if (key !== "notes") render();
  }));
  document.querySelector("[data-meal-text]")?.addEventListener("input", event => {
    state.nutrition[todayKey()] ||= {};
    state.nutrition[todayKey()].mealText = event.target.value;
    saveState();
  });
  document.querySelector("[data-estimate-macros]")?.addEventListener("click", () => {
    const text = document.querySelector("[data-meal-text]")?.value || "";
    const estimate = estimateMacros(text);
    state.nutrition[todayKey()] ||= {};
    Object.assign(state.nutrition[todayKey()], estimate, { mealText: text });
    saveState();
    render();
  });
  document.querySelector("[data-clear-meals]")?.addEventListener("click", () => {
    state.nutrition[todayKey()] = { water: state.nutrition[todayKey()]?.water || "", bodyweight: state.nutrition[todayKey()]?.bodyweight || "" };
    saveState();
    render();
  });
  document.querySelectorAll("[data-setting]").forEach(input => input.addEventListener("input", event => {
    const key = event.target.dataset.setting;
    state.user[key] = event.target.type === "number" ? Number(event.target.value) : event.target.value;
    saveState();
  }));
  document.querySelector("[data-save-split]")?.addEventListener("click", saveSplitFromDom);
  document.querySelector("[data-reset-split]")?.addEventListener("click", () => {
    state.split = structuredClone(defaultSplit);
    saveState();
    render();
  });
  document.querySelector("[data-library-search]")?.addEventListener("input", filterLibrary);
  document.querySelector("[data-library-filter]")?.addEventListener("change", filterLibrary);
  document.querySelector("[data-export]")?.addEventListener("click", exportData);
  document.querySelector("[data-import]")?.addEventListener("change", importData);
  document.querySelector("[data-reset-all]")?.addEventListener("click", () => {
    if (confirm("Reset all MaluGim data?")) {
      state = defaultState();
      saveState();
      render();
    }
  });
}

function bindExercise(card) {
  const id = card.dataset.exercise;
  const log = getWorkoutLog();
  log[id] ||= { sets: [] };
  card.querySelectorAll("[data-set]").forEach(input => input.addEventListener("input", event => {
    const index = Number(event.target.dataset.set);
    log[id].sets[index] ||= {};
    log[id].sets[index][event.target.dataset.field] = Number(event.target.value);
    saveState();
  }));
  card.querySelector(".complete-toggle").addEventListener("change", event => {
    markWorkoutDay();
    log[id].completed = event.target.checked;
    saveState();
    render();
  });
  card.querySelector(".difficulty").addEventListener("change", event => {
    log[id].difficulty = event.target.value;
    saveState();
    render();
  });
  card.querySelector(".exercise-notes").addEventListener("input", event => {
    log[id].notes = event.target.value;
    saveState();
  });
  card.querySelector(".sub-toggle")?.addEventListener("click", () => {
    log[id].substituted = !log[id].substituted;
    saveState();
    render();
  });
}

function saveSplitFromDom() {
  document.querySelectorAll("[data-day-index]").forEach(dayEl => {
    const dayIndex = Number(dayEl.dataset.dayIndex);
    dayEl.querySelectorAll("[data-day-field]").forEach(input => {
      state.split[dayIndex][input.dataset.dayField] = input.value;
    });
    dayEl.querySelectorAll("[data-ex-index]").forEach(exEl => {
      const exIndex = Number(exEl.dataset.exIndex);
      exEl.querySelectorAll("[data-ex-field]").forEach(input => {
        const field = input.dataset.exField;
        state.split[dayIndex].exercises[exIndex][field] = input.value;
        state.split[dayIndex].exercises[exIndex].id = slug(state.split[dayIndex].exercises[exIndex].name);
      });
    });
  });
  saveState();
  render();
}

function filterLibrary() {
  const search = document.querySelector("[data-library-search]").value.toLowerCase();
  const category = document.querySelector("[data-library-filter]").value;
  document.querySelectorAll(".library-card").forEach(card => {
    const matchSearch = card.dataset.search.includes(search);
    const matchCategory = !category || card.dataset.category === category;
    card.style.display = matchSearch && matchCategory ? "" : "none";
  });
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `malugim-${todayKey()}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      state = JSON.parse(reader.result);
      saveState();
      render();
    } catch {
      alert("That JSON file could not be imported.");
    }
  };
  reader.readAsText(file);
}

document.querySelector("#checkinButton").addEventListener("click", () => {
  document.querySelector("#checkinModal").showModal();
});

document.querySelector("#checkinForm").addEventListener("submit", event => {
  if (event.submitter?.value !== "save") return;
  const form = new FormData(event.currentTarget);
  state.checkins.push({ date: todayKey(), energy: form.get("energy"), sleep: form.get("sleep"), notes: form.get("notes") });
  saveState();
});

render();
