"use client";

import { useState } from "react";

const ACCENT = "teal";

const FOCUS_AREAS = [
  "Mindfulness & Present Moment", "Stress & Anxiety Relief", "Deep Relaxation",
  "Self-Compassion", "Breath Work", "Body Scan", "Loving-Kindness",
  "Letting Go", "Inner Peace", "Gratitude", "Sleep Preparation", "Morning Intention"
];

const DURATIONS = [
  { label: "Weekend Retreat (2 days)", value: "2-day weekend retreat" },
  { label: "3-Day Immersion", value: "3-day immersive retreat" },
  { label: "5-Day Deep Dive", value: "5-day deep dive retreat" },
  { label: "7-Day Silent Retreat", value: "7-day silent meditation retreat" },
  { label: "10-Day Intensive", value: "10-day intensive mindfulness retreat" },
];

const ENVIRONMENTS = [
  "Forest / Nature Setting", "Mountain Monastery", "Coastal / Beach",
  "Desert / Canyon", "Urban Retreat Center", "Home-Based / Virtual",
  "Lake or River Side", "Garden / Park"
];

export default function MeditationRetreat() {
  const [focus, setFocus] = useState("");
  const [customFocus, setCustomFocus] = useState("");
  const [duration, setDuration] = useState("2-day weekend retreat");
  const [environment, setEnvironment] = useState("");
  const [level, setLevel] = useState("beginner");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "output">("form");

  const selectedFocus = focus === "custom" ? customFocus : focus;

  const handleGenerate = async () => {
    if (!selectedFocus.trim()) return;
    setLoading(true);
    setOutput("");
    setActiveTab("output");

    const prompt = `You are an experienced meditation teacher, mindfulness instructor, and retreat facilitator. Design a comprehensive, well-structured meditation retreat program.

## Retreat Details
- **Primary Focus:** ${selectedFocus}
- **Duration:** ${duration}
${environment ? `- **Setting/Environment:** ${environment}` : ""}
- **Participant Level:** ${level}

## Format Required
Design a complete retreat program with ALL of the following sections clearly labeled:

### RETREAT TITLE & THEME
[A evocative name for this retreat and its core theme]

### RETREAT OVERVIEW
[Brief description of what participants will experience and the transformative journey]

### DAILY SCHEDULE (Day 1)
[Hour-by-hour schedule for the first day including: wake time, morning practice, meals, meditation sessions, workshops, rest periods, evening practice, bedtime]

### DAILY SCHEDULE (Day 2 / subsequent days as applicable)
[Detailed schedules for remaining days, progressively deepening the practice]

### MEDITATION SESSIONS
[List each meditation session with: name, duration, technique description, guidance notes for facilitators]

### TEACHING / WORKSHOP TOPICS
[Key themes and teachings to be covered each day, with main insights and discussion questions]

### GUIDED MEDITATION SCRIPTS
[Write 2-3 complete guided meditation scripts participants will use, including full narration]

### JOURNALING PROMPTS
[Daily reflective questions for participants to deepen their inner work]

### INTEGRATION GUIDE
[How participants can carry their retreat experience into daily life]

### CONTRAINDICATIONS & SAFETY NOTES
[Important considerations for trauma sensitivity, mental health, and safe practice]

Make this retreat program trauma-informed, evidence-based, and spiritually welcoming to all traditions and none.`;

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      setOutput(data.text || data.error || "Generation failed.");
    } catch {
      setOutput("Error: Could not connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <header className="border-b border-teal-500/20 bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">🧘</span>
          <div>
            <h1 className="text-xl font-bold text-teal-400">AI Meditation Retreat Generator</h1>
            <p className="text-xs text-gray-400">Design transformative meditation retreat programs</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex gap-1 mb-8 bg-gray-800/50 rounded-xl p-1 w-fit">
          {(["form", "output"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-teal-600 text-white shadow-lg"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {tab === "form" ? "📝 Build Retreat" : "📜 View Output"}
            </button>
          ))}
        </div>

        {activeTab === "form" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-5">
              <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
                <h2 className="text-sm font-semibold text-teal-400 uppercase tracking-wider mb-4">Retreat Focus</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                  {FOCUS_AREAS.map((f) => (
                    <button
                      key={f}
                      onClick={() => { setFocus(f); setCustomFocus(""); }}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-all border ${
                        selectedFocus === f && focus !== "custom"
                          ? "bg-teal-600 border-teal-500 text-white"
                          : "bg-gray-700/50 border-gray-600/50 text-gray-300 hover:border-gray-500"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                  <button
                    onClick={() => setFocus("custom")}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-all border ${
                      focus === "custom"
                        ? "bg-teal-600 border-teal-500 text-white"
                        : "bg-gray-700/50 border-gray-600/50 text-gray-300 hover:border-gray-500"
                    }`}
                  >
                    ✏️ Custom...
                  </button>
                </div>
                {focus === "custom" && (
                  <input
                    type="text"
                    placeholder="Enter your retreat focus..."
                    value={customFocus}
                    onChange={(e) => setCustomFocus(e.target.value)}
                    className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-teal-500"
                  />
                )}
              </div>

              <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
                <h2 className="text-sm font-semibold text-teal-400 uppercase tracking-wider mb-4">Retreat Settings</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-400 mb-2 block">Duration</label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500"
                    >
                      {DURATIONS.map((d) => (
                        <option key={d.value} value={d.value}>{d.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-2 block">Environment</label>
                    <select
                      value={environment}
                      onChange={(e) => setEnvironment(e.target.value)}
                      className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500"
                    >
                      <option value="">Any / Not specified</option>
                      {ENVIRONMENTS.map((e) => (
                        <option key={e} value={e}>{e}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-2 block">Participant Level</label>
                    <select
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                      className="w-full bg-gray-700/50 border border-gray-600 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-teal-500"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                      <option value="mixed">Mixed Levels</option>
                    </select>
                  </div>
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={!selectedFocus.trim() || loading}
                className="w-full py-4 rounded-2xl font-bold text-lg transition-all shadow-lg disabled:opacity-40 disabled:cursor-not-allowed bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white"
              >
                {loading ? "🧘 Designing Retreat..." : "✨ Generate Retreat Program"}
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-800/50 rounded-2xl p-5 border border-gray-700/50">
                <h3 className="text-sm font-semibold text-teal-400 mb-3">🕉️ What You Get</h3>
                <ul className="text-xs text-gray-300 space-y-2">
                  <li>✅ Complete daily schedule</li>
                  <li>✅ Guided meditation scripts</li>
                  <li>✅ Teaching workshop topics</li>
                  <li>✅ Journaling prompts</li>
                  <li>✅ Integration guide</li>
                  <li>✅ Safety & contraindications</li>
                </ul>
              </div>
              <div className="bg-gray-800/50 rounded-2xl p-5 border border-gray-700/50">
                <h3 className="text-sm font-semibold text-teal-400 mb-3">💡 Design Tips</h3>
                <ul className="text-xs text-gray-300 space-y-2">
                  <li>• Balance structured sessions with free time</li>
                  <li>• Include transitions between practices</li>
                  <li>• Build progressively toward deeper states</li>
                  <li>• Offer alternative paths for different needs</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === "output" && (
          <div>
            {loading && (
              <div className="text-center py-20">
                <div className="text-5xl mb-4 animate-pulse">🧘</div>
                <p className="text-gray-400 text-sm">Designing your retreat program...</p>
              </div>
            )}
            {!loading && !output && (
              <div className="text-center py-20 text-gray-500">
                <p className="text-4xl mb-4">📜</p>
                <p>Your retreat program will appear here</p>
                <button onClick={() => setActiveTab("form")} className="mt-4 text-teal-400 text-sm hover:underline">
                  ← Back to form
                </button>
              </div>
            )}
            {!loading && output && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs text-gray-400">Generated retreat program — adapt to your context</p>
                  <button
                    onClick={() => navigator.clipboard.writeText(output)}
                    className="text-xs text-teal-400 hover:text-teal-300"
                  >
                    📋 Copy
                  </button>
                </div>
                <div className="bg-gray-800/60 rounded-2xl border border-gray-700/50 p-8">
                  <pre className="whitespace-pre-wrap text-sm text-gray-200 font-mono leading-relaxed">{output}</pre>
                </div>
                <button
                  onClick={() => setActiveTab("form")}
                  className="mt-4 text-sm text-teal-400 hover:underline"
                >
                  ← Generate another retreat
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
