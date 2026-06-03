import { useState, useEffect, useRef } from "react";

const SCREENS = { ONBOARDING: "onboarding", HOME: "home", CHECKIN: "checkin", ACTIVITIES: "activities", GARDEN: "garden" };
const MOODS = [
  { emoji: "😔", label: "heavy", color: "#a8b5c8" },
  { emoji: "😐", label: "meh", color: "#b8c4a8" },
  { emoji: "🙂", label: "okay", color: "#c8d4a0" },
  { emoji: "😊", label: "good", color: "#d4c4a8" },
  { emoji: "🌟", label: "glowing", color: "#e8d4a0" },
];

const PLANT_STAGES = [
  { name: "Seed", days: 0, emoji: "🌰" },
  { name: "Sprout", days: 1, emoji: "🌱" },
  { name: "Leaves", days: 3, emoji: "🌿" },
  { name: "Flower", days: 7, emoji: "🌸" },
  { name: "Tree", days: 14, emoji: "🌳" },
];

const AFFIRMATIONS = [
  "You showed up today. That's enough.",
  "Growth takes time. You are right on schedule.",
  "You are still growing, even when you can't see it.",
  "Rest is part of the journey, not a detour.",
  "Being gentle with yourself is an act of courage.",
  "You don't have to earn your rest.",
  "Small steps are still steps.",
  "You are rooted, even in the storm.",
];

const GRATITUDE_PROMPTS = [
  "Name one tiny thing that felt soft today.",
  "What's something you didn't have to think about today?",
  "Was there a moment, however brief, that felt okay?",
  "What's one thing your body did for you today?",
  "Did something smell, sound, or feel nice today?",
];

// Helper: save to browser storage
function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Helper: load from browser storage
function load(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}

// Helper: get today's date as a string like "2024-03-15"
function today() {
  return new Date().toISOString().split("T")[0];
}

function PlantSVG({ stage, extras = [], animated = true }) {
  const hasButterfly = extras.includes("butterfly");
  const hasSun = extras.includes("sun");
  const hasWater = extras.includes("water");

  return (
    <div style={{ position: "relative", width: 180, height: 200, margin: "0 auto" }}>
      {hasSun && (
        <div style={{
          position: "absolute", top: -10, right: 10,
          fontSize: 32,
          animation: animated ? "floatSun 3s ease-in-out infinite" : "none",
        }}>☀️</div>
      )}
      {hasWater && (
        <div style={{
          position: "absolute", top: 20, left: 5,
          fontSize: 24,
          animation: animated ? "floatWater 2.5s ease-in-out infinite" : "none",
        }}>💧</div>
      )}
      {hasButterfly && (
        <div style={{
          position: "absolute", top: 10, right: 20,
          fontSize: 26,
          animation: animated ? "flutterBy 4s ease-in-out infinite" : "none",
        }}>🦋</div>
      )}

      <svg viewBox="0 0 180 200" width="180" height="200">
        <ellipse cx="90" cy="185" rx="70" ry="12" fill="#c4a882" opacity="0.6" />
        <ellipse cx="90" cy="183" rx="55" ry="8" fill="#d4b896" opacity="0.5" />

        {stage >= 0 && (
          <g style={{ animation: animated ? "growIn 1s ease-out" : "none" }}>
            <ellipse cx="90" cy="175" rx="10" ry="7" fill="#8B6F47" />
          </g>
        )}
        {stage >= 1 && (
          <g style={{ animation: animated ? "growIn 1s ease-out 0.3s both" : "none" }}>
            <path d="M90 175 Q88 155 90 135" stroke="#6B8F47" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M90 155 Q100 148 105 155 Q100 162 90 158" fill="#7CB87A" opacity="0.9" />
          </g>
        )}
        {stage >= 2 && (
          <g style={{ animation: animated ? "growIn 1s ease-out 0.3s both" : "none" }}>
            <path d="M90 175 Q86 145 90 110" stroke="#6B8F47" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M90 145 Q75 135 70 145 Q75 155 90 150" fill="#8CBF7A" />
            <path d="M90 130 Q108 120 112 130 Q108 140 90 136" fill="#7CB87A" />
          </g>
        )}
        {stage >= 3 && (
          <g style={{ animation: animated ? "growIn 1s ease-out 0.3s both" : "none" }}>
            <path d="M90 175 Q84 140 90 95" stroke="#5A7A3A" strokeWidth="4" fill="none" strokeLinecap="round" />
            <circle cx="90" cy="88" r="7" fill="#FFB7C5" opacity="0.9" />
            <circle cx="80" cy="80" r="7" fill="#FFC4CF" opacity="0.85" />
            <circle cx="100" cy="80" r="7" fill="#FFB7C5" opacity="0.85" />
            <circle cx="80" cy="95" r="7" fill="#FFD1D8" opacity="0.8" />
            <circle cx="100" cy="95" r="7" fill="#FFC4CF" opacity="0.8" />
            <circle cx="90" cy="75" r="7" fill="#FFAABB" opacity="0.85" />
            <circle cx="90" cy="87" r="5" fill="#FFF0A0" />
            <path d="M90 145 Q72 132 68 142 Q73 152 90 148" fill="#8CBF7A" />
            <path d="M90 128 Q110 118 114 128 Q109 138 90 134" fill="#7CB87A" />
          </g>
        )}
        {stage >= 4 && (
          <g style={{ animation: animated ? "growIn 1s ease-out 0.3s both" : "none" }}>
            <path d="M90 180 Q84 155 88 110 Q88 90 90 70" stroke="#7A5C3A" strokeWidth="8" fill="none" strokeLinecap="round" />
            <path d="M90 110 Q70 95 60 85" stroke="#7A5C3A" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M90 100 Q112 85 120 75" stroke="#7A5C3A" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M90 90 Q78 70 76 58" stroke="#7A5C3A" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M90 85 Q104 68 108 58" stroke="#7A5C3A" strokeWidth="4" fill="none" strokeLinecap="round" />
            <ellipse cx="90" cy="55" rx="40" ry="35" fill="#6DB56D" opacity="0.85" />
            <ellipse cx="65" cy="65" rx="28" ry="22" fill="#7DC87D" opacity="0.8" />
            <ellipse cx="115" cy="62" rx="28" ry="22" fill="#6DB56D" opacity="0.8" />
            <ellipse cx="90" cy="42" rx="25" ry="20" fill="#85CC85" opacity="0.75" />
            <circle cx="75" cy="48" r="5" fill="#FFB7C5" opacity="0.7" />
            <circle cx="105" cy="52" r="5" fill="#FFC4CF" opacity="0.7" />
            <circle cx="90" cy="35" r="5" fill="#FFD1D8" opacity="0.7" />
          </g>
        )}
      </svg>

      <style>{`
        @keyframes growIn { from { opacity: 0; transform: scale(0.8) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        @keyframes floatSun { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-5px) rotate(15deg); } }
        @keyframes floatWater { 0%,100% { transform: translateY(0); opacity: 1; } 50% { transform: translateY(-8px); opacity: 0.7; } }
        @keyframes flutterBy { 0%,100% { transform: translateX(0) translateY(0) rotate(-5deg); } 25% { transform: translateX(8px) translateY(-5px) rotate(5deg); } 75% { transform: translateX(-5px) translateY(3px) rotate(-3deg); } }
      `}</style>
    </div>
  );
}

function BreathingExercise({ onDone }) {
  const [phase, setPhase] = useState("inhale");
  const [count, setCount] = useState(4);
  const [cycles, setCycles] = useState(0);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const phases = [
      { name: "inhale", duration: 4, next: "hold", scale: 1.4 },
      { name: "hold", duration: 4, next: "exhale", scale: 1.4 },
      { name: "exhale", duration: 6, next: "inhale", scale: 1 },
    ];
    const current = phases.find(p => p.name === phase);
    setCount(current.duration);
    setScale(current.scale);

    const countInterval = setInterval(() => {
      setCount(c => {
        if (c <= 1) {
          clearInterval(countInterval);
          const next = current.next;
          if (next === "inhale") setCycles(c => c + 1);
          setPhase(next);
          return current.duration;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(countInterval);
  }, [phase]);

  useEffect(() => {
    if (cycles >= 3) setTimeout(() => onDone(), 500);
  }, [cycles]);

  const phaseLabels = { inhale: "Breathe in...", hold: "Hold gently...", exhale: "Let it go..." };

  return (
    <div style={{ textAlign: "center", padding: "20px 0" }}>
      <p style={{ fontFamily: "'Lora', serif", fontSize: 13, color: "#9aab8a", marginBottom: 24, letterSpacing: 1 }}>
        {cycles < 3 ? `Cycle ${cycles + 1} of 3` : "Beautiful ✨"}
      </p>
      <div style={{
        width: 130, height: 130, borderRadius: "50%",
        background: "radial-gradient(circle, #c8e6c4 0%, #a8d4a4 60%, #88c484 100%)",
        margin: "0 auto 24px",
        transition: "transform 1.5s ease-in-out",
        transform: `scale(${scale})`,
        boxShadow: "0 0 40px rgba(168,212,164,0.5)",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <span style={{ fontFamily: "'Lora', serif", fontSize: 28, color: "#4a7a4a" }}>{count}</span>
      </div>
      <p style={{ fontFamily: "'Lora', serif", fontSize: 18, color: "#6a8a5a", fontStyle: "italic" }}>
        {phaseLabels[phase]}
      </p>
    </div>
  );
}

export default function RootedApp() {
  // Load all state from localStorage on first render
  const [screen, setScreen] = useState(() => load("rooted_screen", SCREENS.ONBOARDING));
  const [onboardStep, setOnboardStep] = useState(0);
  const [userName, setUserName] = useState(() => load("rooted_userName", ""));
  const [nameInput, setNameInput] = useState("");
  const [plantDays, setPlantDays] = useState(() => load("rooted_plantDays", 0));
  const [extras, setExtras] = useState(() => load("rooted_extras", []));
  const [todayMood, setTodayMood] = useState(() => load("rooted_todayMood", null));
  const [reflection, setReflection] = useState(() => load("rooted_reflection", ""));
  const [checkedInToday, setCheckedInToday] = useState(() => {
    const lastCheckin = load("rooted_lastCheckin", null);
    return lastCheckin === today();
  });
  const [activeActivity, setActiveActivity] = useState(null);
  const [completedActivities, setCompletedActivities] = useState(() => {
    const lastActivity = load("rooted_lastActivityDate", null);
    return lastActivity === today() ? load("rooted_completedActivities", []) : [];
  });
  const [affirmation] = useState(() => AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)]);
  const [gratitudePrompt] = useState(() => GRATITUDE_PROMPTS[Math.floor(Math.random() * GRATITUDE_PROMPTS.length)]);
  const [garden, setGarden] = useState(() => load("rooted_garden", [
    { id: 1, name: "First Seed", stage: 4, period: "Jan – Feb", mood: "🌟", note: "Found the courage to begin." },
    { id: 2, name: "Winter Bloom", stage: 3, period: "Feb – Mar", mood: "🙂", note: "Slowly finding my rhythm." },
  ]));
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [breathingDone, setBreathingDone] = useState(false);
  const [plantedSeed, setPlantedSeed] = useState(false);

  // Reset daily state when a new day starts
  useEffect(() => {
    const lastCheckin = load("rooted_lastCheckin", null);
    if (lastCheckin !== today()) {
      setCheckedInToday(false);
      setTodayMood(null);
      setReflection("");
    }
    const lastActivity = load("rooted_lastActivityDate", null);
    if (lastActivity !== today()) {
      setCompletedActivities([]);
    }
  }, []);

  // Save everything to localStorage whenever it changes
  useEffect(() => { save("rooted_screen", screen); }, [screen]);
  useEffect(() => { save("rooted_userName", userName); }, [userName]);
  useEffect(() => { save("rooted_plantDays", plantDays); }, [plantDays]);
  useEffect(() => { save("rooted_extras", extras); }, [extras]);
  useEffect(() => { save("rooted_todayMood", todayMood); }, [todayMood]);
  useEffect(() => { save("rooted_reflection", reflection); }, [reflection]);
  useEffect(() => { save("rooted_completedActivities", completedActivities); save("rooted_lastActivityDate", today()); }, [completedActivities]);
  useEffect(() => { save("rooted_garden", garden); }, [garden]);

  const currentStage = PLANT_STAGES.reduce((acc, s) => plantDays >= s.days ? s : acc, PLANT_STAGES[0]);
useEffect(() => {
  if (plantDays >= 14 && stageIndex === 4) {
    const newPlant = {
      id: Date.now(),
      name: `Tree of ${new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}`,
      stage: 4,
      period: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
      mood: todayMood || "🌱",
      note: reflection || "A chapter fully grown.",
    };
    setGarden(prev => [...prev, newPlant]);
    setPlantDays(0);
    setExtras([]);
    setCheckedInToday(false);
    setCompletedActivities([]);
    save("rooted_plantDays", 0);
    save("rooted_extras", []);
    alert("🌳 Your tree is fully grown! It has been saved to your garden. A new seed begins.");
  }
}, [plantDays]);
  const stageIndex = PLANT_STAGES.indexOf(currentStage);
  const bg = "linear-gradient(160deg, #f5f0e8 0%, #ede8f0 50%, #e8f0e8 100%)";

  const Card = ({ children, style = {} }) => (
    <div style={{
      background: "rgba(255,255,255,0.75)",
      backdropFilter: "blur(12px)",
      borderRadius: 24,
      padding: "24px 20px",
      marginBottom: 16,
      border: "1px solid rgba(255,255,255,0.9)",
      boxShadow: "0 4px 24px rgba(160,140,120,0.08)",
      ...style
    }}>{children}</div>
  );

  const Btn = ({ children, onClick, style = {}, variant = "primary" }) => (
    <button onClick={onClick} style={{
      background: variant === "primary" ? "linear-gradient(135deg, #b8d4a8 0%, #a8c498 100%)" : "rgba(255,255,255,0.6)",
      border: variant === "primary" ? "none" : "1.5px solid #c8d8b8",
      borderRadius: 50,
      padding: "14px 32px",
      fontFamily: "'Lora', serif",
      fontSize: 15,
      color: variant === "primary" ? "#3a5a2a" : "#6a8a5a",
      cursor: "pointer",
      letterSpacing: 0.3,
      boxShadow: variant === "primary" ? "0 4px 16px rgba(168,196,152,0.4)" : "none",
      transition: "all 0.25s ease",
      ...style
    }}>{children}</button>
  );

  // Onboarding
  if (screen === SCREENS.ONBOARDING) {
    const steps = [
      <div key={0} style={{ textAlign: "center", padding: "20px 0" }}>
        <div style={{ fontSize: 56, marginBottom: 16, animation: "floatSun 4s ease-in-out infinite" }}>🌱</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 38, color: "#4a6a3a", margin: "0 0 12px", fontWeight: 700 }}>Rooted</h1>
        <p style={{ fontFamily: "'Lora', serif", fontSize: 16, color: "#7a8a6a", lineHeight: 1.8, maxWidth: 280, margin: "0 auto 32px" }}>
          A gentle place to grow. No pressure. No streaks. Just showing up.
        </p>
        <p style={{ fontFamily: "'Lora', serif", fontSize: 14, color: "#9aaa8a", fontStyle: "italic", marginBottom: 40 }}>
          "Growth takes time. You are right on schedule."
        </p>
        <Btn onClick={() => setOnboardStep(1)}>Begin gently →</Btn>
        <p style={{ fontFamily: "'Lora', serif", fontSize: 12, color: "#b0bea8", fontStyle: "italic", marginTop: 32 }}>Made by</p>
<p style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, color: "#8a9a7a", marginTop: 4 }}>Arshan Siddiqui & Anoushka Thakur</p>
      </div>,

      <div key={1} style={{ textAlign: "center", padding: "20px 0" }}>
        <div style={{ fontSize: 40, marginBottom: 20 }}>🌿</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: "#4a6a3a", marginBottom: 12 }}>What shall we call you?</h2>
        <p style={{ fontFamily: "'Lora', serif", fontSize: 14, color: "#9aaa8a", marginBottom: 28, fontStyle: "italic" }}>
          Just your first name is enough.
        </p>
        <input
          value={nameInput}
          onChange={e => setNameInput(e.target.value)}
          placeholder="Your name..."
          style={{
            fontFamily: "'Lora', serif", fontSize: 18,
            border: "none", borderBottom: "2px solid #c8d8b8",
            background: "transparent", textAlign: "center",
            padding: "8px 0", width: "100%", maxWidth: 240,
            outline: "none", color: "#4a6a3a", marginBottom: 36,
          }}
        />
        <br />
        <Btn onClick={() => { if (nameInput.trim()) { setUserName(nameInput.trim()); setOnboardStep(2); } }}>
          That's me →
        </Btn>
      </div>,

      <div key={2} style={{ textAlign: "center", padding: "20px 0" }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "#4a6a3a", marginBottom: 8 }}>
          Hello, {userName || "friend"} 🌸
        </h2>
        <p style={{ fontFamily: "'Lora', serif", fontSize: 14, color: "#7a8a6a", lineHeight: 1.8, marginBottom: 24 }}>
          Every great tree begins as a tiny seed. Your journey starts right now, right here.
        </p>
        <div style={{ transform: plantedSeed ? "scale(1.05)" : "scale(1)", transition: "transform 0.5s ease", marginBottom: 24 }}>
          <PlantSVG stage={plantedSeed ? 1 : 0} animated={plantedSeed} />
        </div>
        {!plantedSeed ? (
          <Btn onClick={() => setPlantedSeed(true)}>🌰 Plant your seed</Btn>
        ) : (
          <div>
            <p style={{ fontFamily: "'Lora', serif", fontSize: 15, color: "#7aaa5a", fontStyle: "italic", marginBottom: 24, animation: "growIn 1s ease-out" }}>
              It's alive. ✨ You did that.
            </p>
            <Btn onClick={() => setOnboardStep(3)}>Continue →</Btn>
          </div>
        )}
      </div>,

      <div key={3} style={{ textAlign: "center", padding: "20px 0" }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>💚</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "#4a6a3a", marginBottom: 16 }}>Here's how Rooted works</h2>
        {[
          ["🌱", "Open the app each day", "Your plant grows every time you visit."],
          ["😊", "Check in with your mood", "No judgment. Just noticing."],
          ["🌸", "Do gentle activities", "Optional. Always optional."],
        ].map(([icon, title, desc]) => (
          <div key={title} style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 20, textAlign: "left" }}>
            <span style={{ fontSize: 28, flexShrink: 0 }}>{icon}</span>
            <div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, color: "#4a6a3a", margin: "0 0 2px" }}>{title}</p>
              <p style={{ fontFamily: "'Lora', serif", fontSize: 13, color: "#8a9a7a", margin: 0, fontStyle: "italic" }}>{desc}</p>
            </div>
          </div>
        ))}
        <div style={{ marginTop: 8 }}>
          <Btn onClick={() => { setScreen(SCREENS.HOME); setPlantDays(1); }}>I'm ready 🌿</Btn>
        </div>
      </div>,
    ];

    return (
      <div style={{ minHeight: "100vh", background: bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
        <div style={{ width: "100%", maxWidth: 360 }}>
          <div style={{
            background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)",
            borderRadius: 32, padding: "40px 28px",
            border: "1px solid rgba(255,255,255,0.9)",
            boxShadow: "0 8px 40px rgba(120,100,80,0.1)",
          }}>
            {steps[onboardStep]}
          </div>
        </div>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lora:ital,wght@0,400;0,500;1,400&display=swap');
          @keyframes growIn { from { opacity:0; transform:scale(0.9) translateY(8px); } to { opacity:1; transform:scale(1) translateY(0); } }
          @keyframes floatSun { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-8px) rotate(10deg)} }
          * { box-sizing: border-box; }
        `}</style>
      </div>
    );
  }

  const ActivityModal = ({ type, onClose }) => {
    const [done, setDone] = useState(false);
    const [inputVal, setInputVal] = useState("");

    const complete = (extraType) => {
      setDone(true);
      setExtras(prev => prev.includes(extraType) ? prev : [...prev, extraType]);
      setCompletedActivities(prev => [...prev, type]);
      setTimeout(() => { onClose(); }, 1500);
    };

    const content = {
      gratitude: {
        title: "Tiny Gratitude", icon: "☀️",
        body: (
          <div>
            <p style={{ fontFamily: "'Lora', serif", fontSize: 14, color: "#7a8a6a", fontStyle: "italic", marginBottom: 16, lineHeight: 1.7 }}>{gratitudePrompt}</p>
            <textarea value={inputVal} onChange={e => setInputVal(e.target.value)} placeholder="Take your time..."
              style={{ width: "100%", minHeight: 80, border: "1.5px solid #d8e8c8", borderRadius: 14, padding: 12, fontFamily: "'Lora', serif", fontSize: 14, color: "#4a6a3a", resize: "none", outline: "none", background: "rgba(255,255,255,0.6)" }} />
            <div style={{ marginTop: 16, textAlign: "center" }}>
              <Btn onClick={() => complete("sun")}>Add a little sun ☀️</Btn>
            </div>
          </div>
        )
      },
      notsuck: {
        title: "Something that felt nice", icon: "💚",
        body: (
          <div>
            <p style={{ fontFamily: "'Lora', serif", fontSize: 14, color: "#7a8a6a", fontStyle: "italic", marginBottom: 16, lineHeight: 1.7 }}>
              Not everything today had to be good. But was there one thing — even tiny — that just... wasn't bad?
            </p>
            <textarea value={inputVal} onChange={e => setInputVal(e.target.value)} placeholder="Even something small counts..."
              style={{ width: "100%", minHeight: 80, border: "1.5px solid #d8e8c8", borderRadius: 14, padding: 12, fontFamily: "'Lora', serif", fontSize: 14, color: "#4a6a3a", resize: "none", outline: "none", background: "rgba(255,255,255,0.6)" }} />
            <div style={{ marginTop: 16, textAlign: "center" }}>
              <Btn onClick={() => complete("water")}>Water your plant 💧</Btn>
            </div>
          </div>
        )
      },
      breathing: {
        title: "2-Minute Breathing", icon: "🌬️",
        body: breathingDone ? (
          <div style={{ textAlign: "center", padding: 20 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🦋</div>
            <p style={{ fontFamily: "'Lora', serif", color: "#6a8a5a", fontStyle: "italic" }}>You breathed through it. A butterfly visits your garden.</p>
          </div>
        ) : (
          <BreathingExercise onDone={() => { setBreathingDone(true); complete("butterfly"); }} />
        )
      },
      affirmation: {
        title: "Today's Affirmation", icon: "🌸",
        body: (
          <div style={{ textAlign: "center" }}>
            <div style={{ background: "linear-gradient(135deg, #fce4ec 0%, #f8bbd0 100%)", borderRadius: 20, padding: "28px 20px", margin: "0 0 20px" }}>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: "#8a4a5a", lineHeight: 1.7, fontStyle: "italic", margin: 0 }}>
                "{affirmation}"
              </p>
            </div>
            <Btn onClick={() => complete("sun")}>Carry this with me 🌸</Btn>
          </div>
        )
      },
    };

    const c = content[type];
    if (!c) return null;

    return (
      <div style={{
        position: "fixed", inset: 0, background: "rgba(60,50,40,0.3)", backdropFilter: "blur(4px)",
        display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 100, padding: "0 16px 16px"
      }} onClick={e => e.target === e.currentTarget && onClose()}>
        <div style={{
          background: "linear-gradient(160deg, #f8f4ee 0%, #f0edf5 100%)",
          borderRadius: "28px 28px 20px 20px", padding: "28px 24px",
          width: "100%", maxWidth: 380,
          boxShadow: "0 -8px 40px rgba(100,80,60,0.15)",
          animation: "slideUp 0.35s ease-out",
        }}>
          {done ? (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>✨</div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: "#4a6a3a" }}>Beautiful. Your plant grows.</p>
            </div>
          ) : (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: "#4a6a3a", margin: 0 }}>{c.icon} {c.title}</h3>
                <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#9aaa8a" }}>×</button>
              </div>
              {c.body}
            </>
          )}
        </div>
      </div>
    );
  };

  const navItems = [
    { id: SCREENS.HOME, icon: "🌱", label: "Today" },
    { id: SCREENS.CHECKIN, icon: "😊", label: "Check-in" },
    { id: SCREENS.ACTIVITIES, icon: "✨", label: "Nurture" },
    { id: SCREENS.GARDEN, icon: "🌳", label: "Garden" },
  ];

  const renderHome = () => (
    <div>
      <div style={{ textAlign: "center", marginBottom: 8 }}>
        <p style={{ fontFamily: "'Lora', serif", fontSize: 13, color: "#9aaa8a", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 4 }}>
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </p>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#4a6a3a", margin: "0 0 4px" }}>
          Hello, {userName} 🌿
        </h2>
        <p style={{ fontFamily: "'Lora', serif", fontSize: 14, color: "#7a8a6a", fontStyle: "italic" }}>
          {checkedInToday ? "You showed up today. That's enough." : "Your plant is waiting for you."}
        </p>
      </div>

      <Card>
        <div style={{ textAlign: "center" }}>
          <PlantSVG stage={stageIndex} extras={extras} />
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
            {PLANT_STAGES.map((s, i) => (
              <div key={s.name} style={{
                fontFamily: "'Lora', serif", fontSize: 11,
                padding: "4px 10px", borderRadius: 20,
                background: i === stageIndex ? "linear-gradient(135deg, #b8d4a8, #a8c498)" : "rgba(200,200,200,0.2)",
                color: i === stageIndex ? "#3a5a2a" : "#b0b8a8",
                border: i <= stageIndex ? "1px solid #b8d4a8" : "1px solid transparent",
              }}>{s.name}</div>
            ))}
          </div>
          <p style={{ fontFamily: "'Lora', serif", fontSize: 13, color: "#8a9a7a", marginTop: 12 }}>
            Day {plantDays} · {currentStage.name} stage
          </p>
        </div>
      </Card>

      <Card>
        <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, color: "#6a7a5a", fontStyle: "italic", textAlign: "center", lineHeight: 1.8, margin: 0 }}>
          "{affirmation}"
        </p>
      </Card>

      {!checkedInToday && (
        <div style={{ textAlign: "center" }}>
          <Btn onClick={() => setScreen(SCREENS.CHECKIN)} style={{ width: "100%" }}>
            How are you feeling today? →
          </Btn>
        </div>
      )}

      {checkedInToday && todayMood && (
        <Card style={{ textAlign: "center" }}>
          <p style={{ fontSize: 32, margin: "0 0 4px" }}>{MOODS.find(m => m.label === todayMood)?.emoji}</p>
          <p style={{ fontFamily: "'Lora', serif", fontSize: 13, color: "#8a9a7a", fontStyle: "italic", margin: 0 }}>
            You felt <strong>{todayMood}</strong> today
            {reflection && <> · "{reflection}"</>}
          </p>
        </Card>
      )}
    </div>
  );

  const renderCheckin = () => (
    <div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "#4a6a3a", marginBottom: 6 }}>How are you?</h2>
      <p style={{ fontFamily: "'Lora', serif", fontSize: 14, color: "#9aaa8a", fontStyle: "italic", marginBottom: 24 }}>
        There's no wrong answer here.
      </p>

      <Card>
        <p style={{ fontFamily: "'Lora', serif", fontSize: 13, color: "#8a9a7a", marginBottom: 16, textTransform: "uppercase", letterSpacing: 1 }}>Right now, I feel...</p>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
          {MOODS.map(m => (
            <button key={m.label} onClick={() => setTodayMood(m.label)} style={{
              flex: 1, padding: "12px 4px", borderRadius: 16,
              background: todayMood === m.label ? `${m.color}60` : "rgba(255,255,255,0.5)",
              border: todayMood === m.label ? `2px solid ${m.color}` : "2px solid transparent",
              cursor: "pointer", transition: "all 0.2s",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
            }}>
              <span style={{ fontSize: 28 }}>{m.emoji}</span>
              <span style={{ fontFamily: "'Lora', serif", fontSize: 10, color: "#8a9a7a" }}>{m.label}</span>
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <p style={{ fontFamily: "'Lora', serif", fontSize: 13, color: "#8a9a7a", marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>One word (optional)</p>
        <input value={reflection} onChange={e => setReflection(e.target.value.split(" ")[0])}
          placeholder="e.g. tired, hopeful, numb, okay..."
          style={{
            width: "100%", border: "none", borderBottom: "2px solid #d8e8c8",
            background: "transparent", fontFamily: "'Lora', serif", fontSize: 16,
            color: "#4a6a3a", padding: "8px 0", outline: "none",
          }} />
      </Card>

      {todayMood && (
        <Btn onClick={() => {
          setCheckedInToday(true);
          setPlantDays(d => d + 1);
          save("rooted_lastCheckin", today());
          setScreen(SCREENS.HOME);
        }} style={{ width: "100%" }}>
          Save & grow 🌱
        </Btn>
      )}
    </div>
  );

  const renderActivities = () => (
    <div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "#4a6a3a", marginBottom: 6 }}>Nurture yourself</h2>
      <p style={{ fontFamily: "'Lora', serif", fontSize: 14, color: "#9aaa8a", fontStyle: "italic", marginBottom: 24 }}>
        All optional. Always optional. ✨
      </p>

      {[
        { id: "gratitude", icon: "☀️", title: "Tiny Gratitude", desc: "One small thing that felt soft today", reward: "Adds sunlight to your plant", extra: "sun" },
        { id: "notsuck", icon: "💧", title: "One good thing", desc: "Something that wasn't bad", reward: "Waters your plant", extra: "water" },
        { id: "breathing", icon: "🌬️", title: "2-Min Breathing", desc: "A gentle guided breath", reward: "Calls a butterfly", extra: "butterfly" },
        { id: "affirmation", icon: "🌸", title: "Daily Affirmation", desc: "Something kind to carry with you", reward: "Warms your plant with light", extra: "sun" },
      ].map(act => {
        const done = completedActivities.includes(act.id);
        return (
          <Card key={act.id} style={{ opacity: done ? 0.7 : 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 32, flexShrink: 0 }}>{act.icon}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: "#4a6a3a", margin: "0 0 2px" }}>{act.title}</p>
                <p style={{ fontFamily: "'Lora', serif", fontSize: 12, color: "#8a9a7a", margin: "0 0 4px", fontStyle: "italic" }}>{act.desc}</p>
                <p style={{ fontFamily: "'Lora', serif", fontSize: 11, color: "#aabba0", margin: 0 }}>→ {act.reward}</p>
              </div>
              {done ? (
                <span style={{ fontSize: 22 }}>✅</span>
              ) : (
                <button onClick={() => setActiveActivity(act.id)} style={{
                  background: "linear-gradient(135deg, #b8d4a8, #a8c498)",
                  border: "none", borderRadius: 20, padding: "8px 16px",
                  fontFamily: "'Lora', serif", fontSize: 13, color: "#3a5a2a", cursor: "pointer",
                }}>Start</button>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );

  const renderGarden = () => (
    <div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "#4a6a3a", marginBottom: 6 }}>Your Garden</h2>
      <p style={{ fontFamily: "'Lora', serif", fontSize: 14, color: "#9aaa8a", fontStyle: "italic", marginBottom: 24 }}>
        Every plant is a chapter of your life. 🌿
      </p>

      <Card>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flexShrink: 0, transform: "scale(0.55)", transformOrigin: "left center", width: 80, height: 90, overflow: "hidden" }}>
            <PlantSVG stage={stageIndex} extras={extras} animated={false} />
          </div>
          <div>
            <span style={{ fontFamily: "'Lora', serif", fontSize: 10, textTransform: "uppercase", letterSpacing: 1, color: "#aabba0" }}>Growing now</span>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: "#4a6a3a", margin: "2px 0" }}>Your Current Plant</p>
            <p style={{ fontFamily: "'Lora', serif", fontSize: 12, color: "#8a9a7a", fontStyle: "italic", margin: 0 }}>Day {plantDays} · {currentStage.name}</p>
          </div>
        </div>
      </Card>

      {garden.map(plant => (
        <Card key={plant.id} style={{ cursor: "pointer" }} onClick={() => setSelectedPlant(prev => prev?.id === plant.id ? null : plant)}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ flexShrink: 0, transform: "scale(0.55)", transformOrigin: "left center", width: 80, height: 90, overflow: "hidden" }}>
              <PlantSVG stage={plant.stage} animated={false} />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontFamily: "'Lora', serif", fontSize: 10, textTransform: "uppercase", letterSpacing: 1, color: "#aabba0", margin: "0 0 2px" }}>{plant.period}</p>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: "#4a6a3a", margin: "0 0 2px" }}>{plant.name}</p>
              <p style={{ fontFamily: "'Lora', serif", fontSize: 12, color: "#8a9a7a", fontStyle: "italic", margin: 0 }}>Tap to remember</p>
            </div>
            <span style={{ fontSize: 18, transition: "transform 0.2s", transform: selectedPlant?.id === plant.id ? "rotate(90deg)" : "none" }}>›</span>
          </div>

          {selectedPlant?.id === plant.id && (
            <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid #e8eee0", animation: "growIn 0.3s ease-out" }}>
              <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                <div style={{ background: "rgba(255,255,255,0.7)", borderRadius: 12, padding: "10px 16px", flex: 1, textAlign: "center" }}>
                  <p style={{ fontFamily: "'Lora', serif", fontSize: 11, color: "#9aaa8a", margin: "0 0 2px" }}>Most felt</p>
                  <span style={{ fontSize: 28 }}>{plant.mood}</span>
                </div>
                <div style={{ background: "rgba(255,255,255,0.7)", borderRadius: 12, padding: "10px 16px", flex: 2 }}>
                  <p style={{ fontFamily: "'Lora', serif", fontSize: 11, color: "#9aaa8a", margin: "0 0 4px" }}>A note from then</p>
                  <p style={{ fontFamily: "'Lora', serif", fontSize: 13, color: "#5a7a4a", fontStyle: "italic", margin: 0 }}>"{plant.note}"</p>
                </div>
              </div>
            </div>
          )}
        </Card>
      ))}
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: bg }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lora:ital,wght@0,400;0,500;1,400&display=swap');
        @keyframes growIn { from{opacity:0;transform:scale(0.9) translateY(8px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes slideUp { from{transform:translateY(100%);opacity:0} to{transform:translateY(0);opacity:1} }
        @keyframes floatSun { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-8px) rotate(10deg)} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      <div style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(245,240,232,0.8)", backdropFilter: "blur(16px)",
        padding: "16px 20px 12px",
        borderBottom: "1px solid rgba(200,220,180,0.3)",
      }}>
        <div style={{ maxWidth: 440, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#4a6a3a", fontStyle: "italic" }}>Rooted</h1>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2 }}>
  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 12, color: "#8a9a7a", fontStyle: "italic" }}>Happiness Center</span>
  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
    <span style={{ fontSize: 14 }}>🌱</span>
    <span style={{ fontFamily: "'Lora', serif", fontSize: 12, color: "#8a9a7a" }}>Day {plantDays}</span>
  </div>
</div>
        </div>
      </div>

      <div style={{ maxWidth: 440, margin: "0 auto", padding: "24px 16px 100px" }}>
        {screen === SCREENS.HOME && renderHome()}
        {screen === SCREENS.CHECKIN && renderCheckin()}
        {screen === SCREENS.ACTIVITIES && renderActivities()}
        {screen === SCREENS.GARDEN && renderGarden()}
      </div>

      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: "rgba(245,240,232,0.92)", backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(200,220,180,0.4)",
        padding: "8px 0 max(8px, env(safe-area-inset-bottom))",
      }}>
        <div style={{ maxWidth: 440, margin: "0 auto", display: "flex", justifyContent: "space-around" }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setScreen(item.id)} style={{
              background: "none", border: "none", cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
              padding: "6px 12px", borderRadius: 16,
              transition: "all 0.2s",
            }}>
              <span style={{ fontSize: 22, filter: screen === item.id ? "none" : "grayscale(0.4) opacity(0.6)" }}>{item.icon}</span>
              <span style={{
                fontFamily: "'Lora', serif", fontSize: 10,
                color: screen === item.id ? "#4a7a3a" : "#a0b090",
                fontWeight: screen === item.id ? 500 : 400,
              }}>{item.label}</span>
              {screen === item.id && (
                <div style={{ width: 4, height: 4, borderRadius: 2, background: "#7ab870" }} />
              )}
            </button>
          ))}
        </div>
      </div>

      {activeActivity && <ActivityModal type={activeActivity} onClose={() => setActiveActivity(null)} />}
    </div>
  );
}
