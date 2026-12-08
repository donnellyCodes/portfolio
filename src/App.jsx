import React, { useState, useRef, useCallback, useEffect } from "react";
import { User, FolderOpen, FileText, Terminal as TerminalIcon, Mail,
  Trash2, Settings, Wifi, Volume2, ChevronUp, X, Minus, Square,
  Github, Linkedin, Code2, Search, Image as ImageIcon, ExternalLink, Copy, Trophy, SlidersHorizontal
} from "lucide-react";

/* Portfolio content */
const PROFILE = {
  name: "Donnelly Nyagoha Amaitsa",
  title: "Software Engineer",
  bio: "Software developer with hands-on experience developing full-stack and business-oriented applications. I build thoughtful systems from backend architecture to user interfaces. Experienced in backend development, REST APIs, relational databases, and translating business requirements into functional software solutions. Based in Nairobi.",
  location: "Nairobi, Kenya",
  email: "amaitsadonnelly@gmail.com"
};

const GITHUB_URL = "https://github.com/donnellyCodes";
const LINKEDIN_URL = "https://www.linkedin.com/in/donnelly-amaitsa/";
const CV_URL = "/donnelly-nyagoha-amaitsa-cv.html";

const ACHIEVEMENTS = [
  { id: "first-boot", title: "First Boot", description: "Started the portfolio desktop." },
  { id: "desktop-explorer", title: "Desktop Explorer", description: "Opened several different desktop apps." },
  { id: "project-curious", title: "Project Curious", description: "Explored the project folder." },
  { id: "context-matters", title: "Context Matters", description: "Visited About Me and About This Site." },
  { id: "reference-check", title: "Reference Check", description: "Opened the contact app." },
  { id: "actually-read-it", title: "Actually Read It", description: "Opened the CV." },
  { id: "command-line-curious", title: "Command Line Curious", description: "Ran a terminal command." },
  { id: "help-actually", title: "Help, Actually", description: "Asked the terminal for help." },
];

const PROJECTS = [
  {
    name: "Delivery Service System (SendleDrop)",
    ext: "webapp",
    desc: "A full delivery operations platform, covering order processing, dispatching, live tracking, and admin workflows for individuals, companies, and shops.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Google Maps API"],
    challenge: "Coordinate order handling, dispatch, delivery visibility, and admin work in one service.",
    approach: "Built workflows for order processing, dispatching, live tracking, and operational administration.",
    highlights: ["Google Maps integration", "REST APIs", "PostgreSQL data model"],
    previewSteps: ["Order", "Dispatch", "Track"],
    liveUrl: "https://sendledrop.com",
  },
  {
    name: "Cleaning Service System (Stosam, stosam.com)",
    ext: "webapp",
    desc: "A service management platform for cleaning business, streamlining customer requests, worker assignment, scheduling, and operational tracking end to end.",
    tags: ["React", "Node.js","Express", "PostgreSQL", "REST APIs"],
    challenge: "Keep service requests, customer details, worker assignments, schedules, and operations in sync.",
    approach: "Built an end-to-end service management workflow for coordinating cleaning jobs.",
    highlights: ["Customer requests", "Worker assignment", "Scheduling and tracking"],
    previewSteps: ["Request", "Assign", "Schedule"],
    liveUrl: "https://stosam.com",
  },
  {
    name: "Kazi-Connect",
    ext: "webapp",
    desc: "A blue-collar job finder platform connecting informal workers with employers, powered by AI-driven matching and real-time communication.",
    tags: ["React", "Node.js", "Express.js", "PostgreSQL"],
    challenge: "Help informal workers and employers find relevant opportunities and communicate.",
    approach: "Designed a job-finding platform with AI-driven matching and real-time communication.",
    highlights: ["Worker and employer discovery", "AI-driven matching", "Real-time communication"],
    previewSteps: ["Profile", "Match", "Connect"],
    repoUrl: "https://github.com/donnellyCodes/KAZI-CONNECT",
  },
  {
    name: "Agentic RAG Travel Planner",
    ext: "py",
    desc: "An Agentic travel assistant that builds personalized trip plans based on destination, budget, and duration using a RAG architecture where an LLM powered agent calls live APIs as tools to gather information and reason about it.",
    tags: ["Python", "RAG", "LLM Agents"],
    challenge: "Turn a destination, budget, and trip duration into a useful personalized plan.",
    approach: "Used a retrieval-augmented agent that calls live APIs as tools to gather travel information and reason over it.",
    highlights: ["Personalized itineraries", "Live API tools", "Agentic RAG"],
    previewSteps: ["Budget", "Research", "Itinerary"],
    repoUrl: "https://github.com/donnellyCodes/agent-travel-planner"
  },
];

const SKILL_CATEGORIES = [
  {
    category: "Full-Stack Development",
    desc: "Building end-to-end web applications using React, Node.js, Express, HTML, CSS, and JavaScript with a focus on clean architecture and performance.",
  },
  {
    category: "Backend and Database",
    desc: "Designing and optimizing RESTful APIs, relational database, schemas, and queries using PostgreSQL, MySQL, and SQL.",
  },
  {
    category: "Engineering Practices",
    desc: "Strong problem-solving skills, experience navigating large codebases, debugging production issues, documenting APIs, and collaborating in fast-paced, iterative environments."
  },
];

const REPO_URL = "https://github.com/donnellyCodes/portfolio";

const WALLPAPERS = [
  "radial-gradient(1200px 700px at 20% 10%, #2e5c3e 0%, #1c3b28 38%, #0e2118 75%, #081611 100%)",
  "radial-gradient(1200px 700px at 80% 15%, #3a5c72 0%, #223a4a 40%, #101c24 78%, #0a1216 100%)",
  "radial-gradient(1200px 700px at 50% 90%, #5c3e2e 0%, #3a281c 40%, #1e140e 78%, #100b08 100%)",
  "linear-gradient(180deg, #081116 0%, #101a1c 58%, #0b1514 100%)",
]

const WALLPAPER_NAMES = ["Forest", "Aurora", "Copper", "Arcade"];
const ARCADE_PIXELS = [
  { x: "12%", y: "20%", delay: "-2s", color: "#87a556" },
  { x: "24%", y: "72%", delay: "-8s", color: "#e0b04a" },
  { x: "37%", y: "31%", delay: "-5s", color: "#64c8b7" },
  { x: "46%", y: "82%", delay: "-11s", color: "#87a556" },
  { x: "58%", y: "17%", delay: "-4s", color: "#e0b04a" },
  { x: "67%", y: "62%", delay: "-9s", color: "#64c8b7" },
  { x: "78%", y: "28%", delay: "-6s", color: "#87a556" },
  { x: "88%", y: "76%", delay: "-13s", color: "#e0b04a" },
  { x: "18%", y: "46%", delay: "-10s", color: "#64c8b7" },
  { x: "32%", y: "12%", delay: "-3s", color: "#87a556" },
  { x: "53%", y: "54%", delay: "-7s", color: "#e0b04a" },
  { x: "72%", y: "88%", delay: "-12s", color: "#64c8b7" },
];

const APP_META = {
  about: { title: "about-me.txt", icon: User, w: 420, h: 360 },
  projects: { title: "Projects", icon: FolderOpen, w: 560, h: 420 },
  resume: { title: "resume.pdf", icon: FileText, w: 480, h: 500 },
  terminal: { title: "Terminal", icon: TerminalIcon, w: 520, h: 340 },
  contact: { title: "Contact", icon: Mail, w: 380, h: 320 },
  trash: { title: "Trash", icon: Trash2, w: 340, h: 240 },
  settings: { title: "System Settings", icon: Settings, w: 420, h: 320 },
  "about-site": { title: "About This Site", icon: Code2, w: 400, h: 260 },
  photo: { title: "portrait.jpg", icon: ImageIcon, w: 380, h: 440 },
  achievements: { title: "Achievements", icon: Trophy, w: 380, h: 390 },
};

let zTop = 10;

export default function MintDesktop() {
  const [windows, setWindows] = useState([]); // {id, app, x,y,w,h, z, minimized}
  const [menuOpen, setMenuOpen] = useState(false);
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [clock, setClock] = useState(new Date());
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 720 : false
  );
  const [booted, setBooted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const [wallpaper, setWallpaper] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [arcadeBursts, setArcadeBursts] = useState([]);
  const arcadeRef = useRef(null);
  const arcadeBurstId = useRef(0);

  const [contextMenu, setContextMenu] = useState(null);

  const [toast, setToast] = useState(null);
  const [menuSearch, setMenuSearch] = useState("");
  const [unlockedAchievements, setUnlockedAchievements] = useState([]);
  const unlockedRef = useRef(new Set());
  const openedAppsRef = useRef(new Set());

  const awardAchievement = useCallback((id) => {
    if (unlockedRef.current.has(id)) return;
    unlockedRef.current.add(id);
    const achievement = ACHIEVEMENTS.find((item) => item.id === id);
    if (!achievement) return;
    setUnlockedAchievements((current) => [...current, id]);
    setToast({ title: "Achievement unlocked", body: achievement.title, achievement: true });
  }, []);

  const noteAppOpen = useCallback((app) => {
    openedAppsRef.current.add(app);
    if (openedAppsRef.current.size >= 3) awardAchievement("desktop-explorer");
    if (app === "projects") awardAchievement("project-curious");
    if (app === "contact") awardAchievement("reference-check");
    if (app === "resume") awardAchievement("actually-read-it");
    if (openedAppsRef.current.has("about") && openedAppsRef.current.has("about-site")) {
      awardAchievement("context-matters");
    }
  }, [awardAchievement]);

  const noteTerminalCommand = useCallback((command) => {
    if (command) awardAchievement("command-line-curious");
    if (command === "help") awardAchievement("help-actually");
  }, [awardAchievement]);

  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000 * 30);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(motionPreference.matches);
    updateMotionPreference();
    motionPreference.addEventListener?.("change", updateMotionPreference);
    return () => motionPreference.removeEventListener?.("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < 720);
      setWindows((current) => current.map((win) => win.maximized
        ? { ...win, w: window.innerWidth, h: Math.max(220, window.innerHeight - 38) }
        : {
          ...win,
          x: Math.min(win.x, Math.max(0, window.innerWidth - 280)),
          y: Math.min(win.y, Math.max(0, window.innerHeight - 238)),
          w: Math.min(win.w, window.innerWidth),
          h: Math.min(win.h, Math.max(200, window.innerHeight - 38)),
        }));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 5200);
    return () => clearTimeout(timer);
  }, [toast]);

  const openApp = useCallback((app) => {
    noteAppOpen(app);
    setMenuOpen(false);
    setMenuSearch("");
    setWindows((prev) => {
      const existing = prev.find((w) => w.app === app);
      zTop += 1;
      if (existing) {
        return prev.map((w) =>
          w.app === app ? { ...w, minimized: false, z: zTop } : w
        );
      }
      const meta = APP_META[app];
      const count = prev.length;
      const width = Math.min(meta.w, window.innerWidth);
      const height = Math.min(meta.h, Math.max(200, window.innerHeight - 38));
      return [
        ...prev,
        {
          id: app + "-" + Date.now(),
          app,
          x: Math.min(90 + (count % 5) * 34, Math.max(0, window.innerWidth - width)),
          y: Math.min(60 + (count % 5) * 28, Math.max(0, window.innerHeight - height - 38)),
          w: width,
          h: height,
          z: zTop,
          minimized: false,
        },
      ];
    });
  }, [noteAppOpen]);

  const closeApp = (id) => setWindows((prev) => prev.filter((w) => w.id !== id));
  const minimizeApp = (id) =>
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, minimized: true } : w)));
  const focusApp = (id) => {
    zTop += 1;
    const z = zTop;
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, z, minimized: false } : w)));
  };
  const moveWindow = (id, x, y) => setWindows((prev) => prev.map((win) => {
    if (win.id !== id || win.maximized) return win;
    return {
      ...win,
      x: Math.max(0, Math.min(x, Math.max(0, window.innerWidth - win.w))),
      y: Math.max(0, Math.min(y, Math.max(0, window.innerHeight - 38 - win.h))),
    };
  }));
  const resizeWindow = (id, width, height) => setWindows((prev) => prev.map((win) => {
    if (win.id !== id || win.maximized) return win;
    return {
      ...win,
      w: Math.max(280, Math.min(width, window.innerWidth - win.x)),
      h: Math.max(200, Math.min(height, window.innerHeight - 38 - win.y)),
    };
  }));
  const toggleMaximize = (id) => setWindows((prev) => prev.map((win) => {
    if (win.id !== id) return win;
    if (win.maximized) {
      const bounds = win.restoreBounds || win;
      const width = Math.min(bounds.w, window.innerWidth);
      const height = Math.min(bounds.h, Math.max(200, window.innerHeight - 38));
      return {
        ...win,
        ...bounds,
        x: Math.min(bounds.x, Math.max(0, window.innerWidth - width)),
        y: Math.min(bounds.y, Math.max(0, window.innerHeight - height - 38)),
        w: width,
        h: height,
        maximized: false,
        restoreBounds: null,
      };
    }
    return {
      ...win,
      restoreBounds: { x: win.x, y: win.y, w: win.w, h: win.h },
      x: 0,
      y: 0,
      w: window.innerWidth,
      h: Math.max(220, window.innerHeight - 38),
      maximized: true,
    };
  }));
  const toggleMinimizeFromTaskbar = (id) => {
    setWindows((prev) => {
      const w = prev.find((x) => x.id === id);
      if (!w) return prev;
      if (w.minimized) {
        zTop += 1;
        return prev.map((x) => (x.id === id ? { ...x, minimized: false, z: zTop } : x));
      }
      return prev.map((x) => (x.id === id ? { ...x, minimized: true } : x));
    });
  };

  const handleDesktopPointerMove = (e) => {
    if (wallpaper !== 3 || isMobile || prefersReducedMotion || e.pointerType === "touch") return;
    const bounds = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (e.clientY - bounds.top) / bounds.height));
    arcadeRef.current?.style.setProperty("--pointer-x", `${x * 100}%`);
    arcadeRef.current?.style.setProperty("--pointer-y", `${y * 100}%`);
    arcadeRef.current?.style.setProperty("--shift-x", `${(x - 0.5) * 12}px`);
    arcadeRef.current?.style.setProperty("--shift-y", `${(y - 0.5) * 10}px`);
  };

  const handleDesktopClick = (e) => {
    setMenuOpen(false);
    setControlCenterOpen(false);
    setSelectedIcon(null);
    setContextMenu(null);
    if (wallpaper !== 3 || isMobile || prefersReducedMotion || e.target !== e.currentTarget) return;

    const bounds = e.currentTarget.getBoundingClientRect();
    const id = ++arcadeBurstId.current;
    setArcadeBursts((current) => [...current, {
      id,
      x: e.clientX - bounds.left,
      y: e.clientY - bounds.top,
    }]);
    window.setTimeout(() => {
      setArcadeBursts((current) => current.filter((burst) => burst.id !== id));
    }, 850);
  };

  if (!booted) {
    return <BootScreen onDone={() => { setBooted(true); awardAchievement("first-boot"); }} />;
  }

  if (!unlocked) {
    return <LockScreen onUnlock={() => setUnlocked(true)} />;
  }

  if (isMobile) {
    return <MobileHome onAppOpen={noteAppOpen} onTerminalCommand={noteTerminalCommand} unlockedAchievements={unlockedAchievements} />;
  }

  return (
    <div
      style={{
        fontFamily: "'Ubuntu', 'Segoe UI', system-ui, sans-serif",
        width: "100%",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        background: WALLPAPERS[wallpaper],
        transition: "background 0.6s ease",
        userSelect: "none",
      }}
      onClick={handleDesktopClick}
      onPointerMove={handleDesktopPointerMove}
      onContextMenu={(e) => {
        e.preventDefault();
        setMenuOpen(false);
        setControlCenterOpen(false);
        setContextMenu({ x: e.clientX, y: e.clientY });
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        .mint-scroll::-webkit-scrollbar { width: 8px; }
        .mint-scroll::-webkit-scrollbar-thumb { background: #4a5e4a; border-radius: 4px; }
        .mint-btn:hover { background: rgba(255,255,255,0.08); }
        .desktop-icon:hover .icon-box { background: rgba(255,255,255,0.10); }
        .desktop-icon.selected .icon-box { background: rgba(135,178,86,0.35); outline: 1px solid rgba(135,178,86,0.6); }
        .taskbar-win:hover { background: rgba(255,255,255,0.10); }
        .menu-item:hover { background: #4a7c3a !important; color: #fff !important; }
        .titlebar-btn:hover { filter: brightness(1.3); }
        .trophy-notice { animation: trophy-glow 1.2s ease-in-out 2; }
        @keyframes trophy-glow { 50% { color: #d3efb4; filter: drop-shadow(0 0 6px #b7d98f); } }
        .portrait-widget { transition: transform 0.15s ease, border-color 0.15s ease; }
        .portrait-widget:hover { transform: scale(1.03); border-color: rgba(135,165,86,0.9); }
        @keyframes toast-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes window-in { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }
        @keyframes motd-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>


      {/* subtle texture */}
      <div style={{ position: "absolute", inset: 0, background: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E\")", pointerEvents: "none" }} />

      {wallpaper === 3 && (
        <div
          className={`arcade-wallpaper${prefersReducedMotion || isMobile ? " arcade-static" : ""}`}
          ref={arcadeRef}
          aria-hidden="true"
        >
          <div className="arcade-cursor-glow" />
          <div className="arcade-grid" />
          <div className="arcade-scanlines" />
          {!prefersReducedMotion && !isMobile && ARCADE_PIXELS.map((pixel, index) => (
            <span
              key={index}
              className="arcade-pixel"
              style={{ left: pixel.x, top: pixel.y, animationDelay: pixel.delay, backgroundColor: pixel.color, color: pixel.color }}
            />
          ))}
          {arcadeBursts.map((burst) => (
            <span key={burst.id} className="arcade-burst" style={{ left: burst.x, top: burst.y }} />
          ))}
        </div>
      )}

      {/* Portrait Widget, top-right */}
      <button
        type="button"
        aria-label={`Open portrait viewer for ${PROFILE.name}`}
        onClick={(e) => { e.stopPropagation(); openApp("photo"); }}
        style={{
          position: "absolute", top: 20, right: 20, width: 128,
          cursor: "pointer", textAlign: "center", background: "transparent", border: 0, padding: 0, font: "inherit",
        }}
      >
        <div
          className="portrait-widget"
          style={{
            width: 128, height: 156, borderRadius: 10, overflow: "hidden",
            border: "2px solid rgba(135,165,86,0.55)", boxShadow: "0 10px 26px rgba(0,0,0,0.4)",
          }}
        >
          <img
            src="/portrait.jpg"
            alt={PROFILE.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div style={{ marginTop: 8, fontFamily: "'Ubuntu Mono', monospace" }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 0.5, color: "rgba(223,232,222,0.92)", textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>
            {PROFILE.name.toUpperCase()}
          </div>
          <div style={{ fontSize: 10.5, color: "rgba(135,165,86,0.95)", marginTop: 2 }}>
            {PROFILE.title}
          </div>
        </div>
      </button>

      {/* Desktop icons */}
      <div style={{ position: "absolute", top: 20, left: 16, display: "flex", flexDirection: "column", gap: 4 }}>
        {["about", "projects", "resume", "terminal", "contact", "trash"].map((app) => {
          const meta = APP_META[app];
          const Icon = meta.icon;
          return (
            <button
              type="button"
              key={app}
              className={`desktop-icon${selectedIcon === app ? " selected" : ""}`}
              onClick={(e) => { e.stopPropagation(); setSelectedIcon(app); }}
              onDoubleClick={(e) => { e.stopPropagation(); openApp(app); }}
              onPointerUp={(e) => { if (e.pointerType === "touch") { e.stopPropagation(); openApp(app); } }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); openApp(app); }
              }}
              aria-label={`Open ${meta.title}`}
              aria-pressed={selectedIcon === app}
              style={{ width: 86, textAlign: "center", cursor: "pointer", padding: 4, color: "inherit", font: "inherit", border: 0, background: "transparent" }}
            >
              <div className="icon-box" style={{ width: 52, height: 52, margin: "0 auto 4px", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.04)" }}>
                <Icon size={28} color="#dfe8de" strokeWidth={1.6} />
              </div>
              <div style={{ fontSize: 11.5, color: "#f2f5f0", textShadow: "0 1px 2px rgba(0,0,0,0.7)", lineHeight: 1.2 }}>
                {meta.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Welcome / status widget */}
      <div
        style={{
          position: "absolute", left: 20, bottom: 56, maxWidth: 340,
          pointerEvents: "none", fontFamily: "'Ubuntu Mono', monospace",
          animation: "motd-in 0.5s ease 0.15s both",
        }}
      >
        <div style={{ fontSize: 12, color: "rgba(135,165,86,0.9)" }}>$ whoami</div>
        <div style={{ fontSize: 15, fontWeight: 700, color: "rgba(223,232,222,0.92)", marginTop: 2, textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>
          {PROFILE.name.toUpperCase()}
        </div>
        <div style={{ fontSize: 11.5, color: "rgba(180,195,175,0.8)", marginTop: 1 }}>
          {PROFILE.title} · {PROFILE.location}
        </div>
        <div style={{ fontSize: 11.5, color: "rgba(200,210,195,0.75)", marginTop: 10, lineHeight: 1.5 }}>
              Welcome to my desktop — double-click any icon on the left, or press Enter to open it.
        </div>
        <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 3 }}>
          <div style={{ fontSize: 11, color: "rgba(200,210,195,0.85)" }}>
            <span style={{ color: "rgba(135,165,86,0.95)", fontWeight: 700 }}>STATUS </span> Open to opportunities
          </div>
          <div style={{ fontSize: 11, color: "rgba(200,210,195,0.85)" }}>
            <span style={{ color: "rgba(135,165,86,0.95)", fontWeight: 700 }}>FOCUS  </span> Full-stack development
          </div>
        </div>
      </div>
      {/* Windows */}
      {windows.map((w) => (
        !w.minimized && (
          <MintWindow
            key={w.id}
            win={w}
            onClose={() => closeApp(w.id)}
            onMinimize={() => minimizeApp(w.id)}
            onFocus={() => focusApp(w.id)}
            onMove={(x, y) => moveWindow(w.id, x, y)}
            onResize={(width, height) => resizeWindow(w.id, width, height)}
            onToggleMaximize={() => toggleMaximize(w.id)}
            onTerminalCommand={noteTerminalCommand}
            unlockedAchievements={unlockedAchievements}
          />
        )
      ))}

      {/* Start menu */}
      {menuOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "absolute", left: 8, bottom: 46, width: 300, height: 380,
            background: "#2b332c", border: "1px solid #445046", borderRadius: 6,
            boxShadow: "0 12px 32px rgba(0,0,0,0.5)", zIndex: 9999, display: "flex", flexDirection: "column", overflow: "hidden"
          }}
        >
          <div style={{ padding: "14px 16px", borderBottom: "1px solid #3c453d", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", overflow: "hidden", border: "2px solid #87a556", flexShrink: 0 }}>
              <img src="/portrait.jpg" alt={PROFILE.name} style={{width: "100%", height: "100%", objectFit: "cover"}} />
            </div>
            <div>
              <div style={{ color: "#f2f5f0", fontSize: 13.5, fontWeight: 600 }}>{PROFILE.name}</div>
              <div style={{ color: "#9db096", fontSize: 11.5 }}>{PROFILE.title}</div>
            </div>
          </div>
          <label style={{ padding: 8, display: "flex", alignItems: "center", gap: 6, borderBottom: "1px solid #3c453d" }}>
            <Search size={14} color="#8a9a86" />
            <input
              aria-label="Search applications"
              placeholder="Type to search…"
              value={menuSearch}
              onChange={(e) => setMenuSearch(e.target.value)}
              style={{ minWidth: 0, width: "100%", color: "#e7ede4", fontSize: 12, background: "transparent", border: 0, outline: "none" }}
            />
          </label>
          <div className="mint-scroll" style={{ flex: 1, overflowY: "auto", padding: "6px 0" }}>
            {Object.entries(APP_META).filter(([, meta]) => meta.title.toLowerCase().includes(menuSearch.trim().toLowerCase())).map(([app, meta]) => {
              const Icon = meta.icon;
              return (
                <button
                  type="button"
                  key={app}
                  className="menu-item"
                  onClick={() => openApp(app)}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "8px 16px", cursor: "pointer", color: "#dbe4d8", fontSize: 13, textAlign: "left", border: 0, background: "transparent" }}
                >
                  <Icon size={17} strokeWidth={1.6} />
                  {meta.title}
                </button>
              );
            })}
            {Object.values(APP_META).every((meta) => !meta.title.toLowerCase().includes(menuSearch.trim().toLowerCase())) && (
              <div role="status" style={{ padding: "12px 16px", color: "#9db096", fontSize: 12 }}>No applications found.</div>
            )}
          </div>
          <div style={{ padding: "8px 16px", borderTop: "1px solid #3c453d", display: "flex", gap: 14 }}>
            <a href={GITHUB_URL} aria-label="GitHub profile" target="_blank" rel="noreferrer" style={{ color: "#9db096" }}><Github size={16} /></a>
            <a href={LINKEDIN_URL} aria-label="LinkedIn profile" target="_blank" rel="noreferrer" style={{ color: "#9db096" }}><Linkedin size={16} /></a>
          </div>
        </div>
      )}

      {/* Right-click context menu */}
      {contextMenu && (
        <div onClick={(e) => e.stopPropagation()}
          style={{
            position: "absolute", left: contextMenu.x, top: contextMenu.y, width: 210,
            background: "#2b332c", border: "1px solid #445046", borderRadius: 6,
            boxShadow: "0 12px 32px rgba(0,0,0,0.5)", zIndex: 10000, overflow: "hidden",
            padding: "4px 0"
          }}
        >
          <button type="button"
            className="menu-item"
            onClick={() => { setWallpaper((w) => (w + 1) % WALLPAPERS.length); setContextMenu(null); }}
            style={{ width: "100%", padding: "8px 16px", border: 0, background: "transparent", textAlign: "left", fontSize: 12.5, color: "#dbe4d8", cursor: "pointer" }}
          >
            Change Wallpaper · {WALLPAPER_NAMES[wallpaper]}
          </button>

          <button type="button"
            className="menu-item"
            onClick={() => { openApp("about-site"); setContextMenu(null); }}
            style={{ width: "100%", padding: "8px 16px", border: 0, background: "transparent", textAlign: "left", fontSize: 12.5, color: "#dbe4d8", cursor: "pointer" }}
          >
            About This Site
          </button>

          <a
            className="menu-item"
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() => setContextMenu(null)}
            style={{ display: "block", padding: "8px 16px", fontSize: 12.5, color: "#dbe4d8", cursor: "pointer", textDecoration: "none" }}
          >
            View Source
          </a>

          <button type="button"
            className="menu-item"
            onClick={() => { openApp("settings"); setContextMenu(null); }}
            style={{ width: "100%", padding: "8px 16px", border: 0, background: "transparent", textAlign: "left", fontSize: 12.5, color: "#dbe4d8", cursor: "pointer" }}
          >
            Display Settings
          </button>
        </div>
      )}

      {/* Notification toast */}
      {toast && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "absolute", right: 16, top: 48, width: "min(300px, calc(100vw - 32px))",
            background: "#2b332c", border: "1px solid #445046", borderRadius: 8,
            boxShadow: "0 12px 32px rgba(0,0,0,0.5)", zIndex: 9997, padding: 14,
            animation: "toast-in 0.35s ease"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Trophy size={15} color="#87a556" aria-hidden="true" />
              <span style={{ fontSize: 12.5, fontWeight: 600, color: "#f2f5f0" }}>{toast.title}</span>
            </div>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setToast(null)}
              style={{ background: "transparent", border: "none", color: "#7c8c78", cursor: "pointer", padding: 0 }}
            >
              <X size={14} />
            </button>
          </div>
          <button
            type="button"
            onClick={() => { openApp("achievements"); setToast(null); }}
            style={{ display: "block", marginTop: 7, padding: 0, textAlign: "left", background: "transparent", border: "none", color: "#c2ccbf", fontSize: 12, cursor: "pointer" }}
          >
            {toast.body} <span style={{ color: "#a8c48a" }}>· View achievements</span>
          </button>
        </div>
      )}

      {controlCenterOpen && (
        <div className="control-center" onClick={(event) => event.stopPropagation()}>
          <div className="control-center-heading">
            <div>
              <strong>Control Center</strong>
              <span>Portfolio OS</span>
            </div>
            <button type="button" aria-label="Close control center" onClick={() => setControlCenterOpen(false)}><X size={15} /></button>
          </div>
          <div className="control-center-toggles">
            <button type="button" className={`control-tile${wifiEnabled ? " active" : ""}`} aria-pressed={wifiEnabled} onClick={() => setWifiEnabled((enabled) => !enabled)}>
              <Wifi size={17} />
              <span><strong>Wi-Fi</strong><small>{wifiEnabled ? "Connected" : "Off"}</small></span>
            </button>
            <button type="button" className={`control-tile${soundEnabled ? " active" : ""}`} aria-pressed={soundEnabled} onClick={() => setSoundEnabled((enabled) => !enabled)}>
              <Volume2 size={17} />
              <span><strong>Sound</strong><small>{soundEnabled ? "On" : "Muted"}</small></span>
            </button>
          </div>
          <button type="button" className="control-action" onClick={() => { setWallpaper((current) => (current + 1) % WALLPAPERS.length); setControlCenterOpen(false); }}>
            <ImageIcon size={16} /><span>Wallpaper</span><small>{WALLPAPER_NAMES[wallpaper]}</small>
          </button>
          <button type="button" className="control-action" onClick={() => { setControlCenterOpen(false); openApp("settings"); }}>
            <Settings size={16} /><span>Display settings</span>
          </button>
          <button type="button" className="control-action" onClick={() => { setControlCenterOpen(false); setUnlocked(false); }}>
            <User size={16} /><span>Lock screen</span>
          </button>
        </div>
      )}

      {/* Bottom panel (Cinnamon taskbar) */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "absolute", left: 0, right: 0, bottom: 0, height: 38,
          background: "#242a25", borderTop: "1px solid #3a453c",
          display: "flex", alignItems: "center", padding: "0 6px", gap: 6,
          zIndex: 9998, boxShadow: "0 -2px 8px rgba(0,0,0,0.25)"
        }}
      >
        <button
          type="button"
          className="mint-btn"
          onClick={() => { setControlCenterOpen(false); setMenuOpen((v) => !v); }}
          aria-expanded={menuOpen}
          aria-haspopup="true"
          aria-label="Toggle applications menu"
          style={{
            display: "flex", alignItems: "center", gap: 6, background: menuOpen ? "rgba(255,255,255,0.1)" : "transparent",
            border: "none", color: "#e7ede4", padding: "5px 10px", borderRadius: 4, cursor: "default", fontSize: 13, fontWeight: 500
          }}
        >
          <div style={{ width: 18, height: 18, borderRadius: 4, background: "#87a556", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 8, height: 8, background: "#1c2419", borderRadius: 2 }} />
          </div>
          Menu
        </button>

        <div style={{ width: 1, height: 20, background: "#3a453c" }} />

        {/* pinned quick launchers */}
        {["about", "projects", "terminal"].map((app) => {
          const Icon = APP_META[app].icon;
          return (
            <button type="button" key={app} className="mint-btn" onClick={() => openApp(app)} title={APP_META[app].title} aria-label={`Open ${APP_META[app].title}`}
              style={{ background: "transparent", border: "none", padding: 6, borderRadius: 4, cursor: "pointer", color: "#c7d3c3" }}>
              <Icon size={16} strokeWidth={1.8} />
            </button>
          );
        })}

        <div style={{ width: 1, height: 20, background: "#3a453c" }} />

        {/* running windows */}
        <div style={{ display: "flex", gap: 4, flex: 1, overflowX: "auto" }}>
          {windows.map((w) => {
            const meta = APP_META[w.app];
            const Icon = meta.icon;
            return (
              <button
                key={w.id}
                className="taskbar-win"
                onClick={() => toggleMinimizeFromTaskbar(w.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 6, background: w.minimized ? "transparent" : "rgba(135,165,86,0.18)",
                  border: "none", borderBottom: w.minimized ? "2px solid transparent" : "2px solid #87a556",
                  color: "#e7ede4", padding: "4px 10px", borderRadius: 3, cursor: "default", fontSize: 12, maxWidth: 150
                }}
              >
                <Icon size={13} />
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{meta.title}</span>
              </button>
            );
          })}
        </div>

        {/* system tray */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#c7d3c3", paddingRight: 8 }}>
          <button
            type="button"
            aria-label="Open control center"
            aria-expanded={controlCenterOpen}
            title="Control Center"
            onClick={() => { setMenuOpen(false); setControlCenterOpen((open) => !open); }}
            className="control-center-trigger"
          >
            <SlidersHorizontal size={15} />
          </button>
          <button
            type="button"
            aria-label="Open achievements"
            title="Achievements"
            onClick={() => openApp("achievements")}
            className={toast?.achievement ? "trophy-notice" : ""}
            style={{ display: "inline-flex", alignItems: "center", background: "transparent", border: 0, color: "#c7d3c3", padding: 2, cursor: "pointer" }}
          >
            <Trophy size={15} />
          </button>
          <span style={{ fontSize: 12.5, color: "#e7ede4" }}>
            {clock.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
          <ChevronUp size={13} />
        </div>
      </div>
    </div>
  );
}

/* Draggable window */
function MintWindow({ win, onClose, onMinimize, onFocus, onMove, onResize, onToggleMaximize, onTerminalCommand, unlockedAchievements }) {
  const meta = APP_META[win.app];
  const Icon = meta.icon;
  const dragState = useRef(null);
  const resizeState = useRef(null);

  const startDrag = (e) => {
    if (e.target.closest("button") || win.maximized) return;
    onFocus();
    dragState.current = { pointerId: e.pointerId, x: e.clientX - win.x, y: e.clientY - win.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const moveDrag = (e) => {
    if (!dragState.current || dragState.current.pointerId !== e.pointerId) return;
    onMove(e.clientX - dragState.current.x, e.clientY - dragState.current.y);
  };
  const startResize = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onFocus();
    resizeState.current = { pointerId: e.pointerId, x: e.clientX, y: e.clientY, w: win.w, h: win.h };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const moveResize = (e) => {
    if (!resizeState.current || resizeState.current.pointerId !== e.pointerId) return;
    onResize(
      resizeState.current.w + e.clientX - resizeState.current.x,
      resizeState.current.h + e.clientY - resizeState.current.y
    );
  };

  return (
    <div
      onPointerDown={onFocus}
      style={{
        position: "absolute", left: win.x, top: win.y, width: win.w, height: win.h,
        background: "#232823", border: "1px solid #3d473e", borderRadius: 7,
        boxShadow: "0 18px 46px rgba(0,0,0,0.45)", zIndex: win.z, display: "flex", flexDirection: "column", overflow: "hidden",
        animation: "window-in 0.16s ease"
      }}
    >
      {/* title bar */}
      <div
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={() => { dragState.current = null; }}
        onDoubleClick={(e) => { if (!e.target.closest("button")) onToggleMaximize(); }}
        style={{
          height: 34, background: "linear-gradient(#3a453c, #2c342d)", display: "flex", alignItems: "center",
          padding: "0 8px", cursor: win.maximized ? "default" : "grab", borderBottom: "1px solid #1e241f", gap: 8,
          touchAction: "none", flexShrink: 0,
        }}
      >
        <Icon size={14} color="#c7d3c3" />
        <div style={{ flex: 1, color: "#e7ede4", fontSize: 12.5, fontWeight: 500 }}>{meta.title}</div>
        <button type="button" className="titlebar-btn" aria-label={`Minimize ${meta.title}`} onClick={onMinimize} style={{ background: "#4a5e4a", border: "none", width: 20, height: 20, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <Minus size={11} color="#101410" />
        </button>
        <button type="button" className="titlebar-btn" aria-label={win.maximized ? `Restore ${meta.title}` : `Maximize ${meta.title}`} onClick={onToggleMaximize} style={{ background: "#e0b04a", border: "none", width: 20, height: 20, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          {win.maximized ? <Copy size={9} color="#101410" /> : <Square size={9} color="#101410" />}
        </button>
        <button type="button" className="titlebar-btn" aria-label={`Close ${meta.title}`} onClick={onClose} style={{ background: "#d9604a", border: "none", width: 20, height: 20, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <X size={11} color="#101410" />
        </button>
      </div>

      {/* content */}
      <div className="mint-scroll" style={{ flex: 1, minHeight: 0,overflowY: "auto", padding: 18, color: "#dfe8de" }}>
        <AppContent app={win.app} onTerminalCommand={onTerminalCommand} unlockedAchievements={unlockedAchievements} />
      </div>
      {!win.maximized && (
        <button
          type="button"
          className="window-resize-handle"
          aria-label={`Resize ${meta.title}`}
          title="Drag to resize"
          onPointerDown={startResize}
          onPointerMove={moveResize}
          onPointerUp={() => { resizeState.current = null; }}
          onKeyDown={(e) => {
            const step = e.shiftKey ? 40 : 16;
            if (e.key === "ArrowRight") onResize(win.w + step, win.h);
            if (e.key === "ArrowLeft") onResize(win.w - step, win.h);
            if (e.key === "ArrowDown") onResize(win.w, win.h + step);
            if (e.key === "ArrowUp") onResize(win.w, win.h - step);
          }}
        />
      )}
    </div>
  );
}

/* App content */
function AppContent({ app, onTerminalCommand, unlockedAchievements = [] }) {
  if (app === "about") {
    return (
      <div style={{ fontFamily: "'Ubuntu Mono', monospace", fontSize: 13, lineHeight: 1.7 }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", overflow: "hidden", border: "2px solid #87a556", marginBottom: 10 }}>
          <img src="/portrait.jpg" alt={PROFILE.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ color: "#87a556", fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{PROFILE.name}</div>
        <div style={{ color: "#9db096", marginBottom: 14 }}>{PROFILE.title} · {PROFILE.location}</div>
        <p style={{ margin: 0, color: "#dfe8de" }}>{PROFILE.bio}</p>
        <div style={{ marginTop: 16, color: "#9db096" }}>$ skills --list</div>
        <div style={{ marginTop: 8 }}>
          {SKILL_CATEGORIES.map((s) => (
            <div key={s.category} style={{ marginBottom: 10 }}>
              <div style={{ color: "#87a556", fontWeight: 600, fontSize: 12.5 }}>{s.category}</div>
              <div style={{ color: "#c2ccbf", fontSize: 12, lineHeight: 1.6, marginTop: 2 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (app === "projects") {
    return (
      <div className="project-grid">
        {PROJECTS.map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>
    );
  }

  if (app === "resume") {
    return (
      <div style={{ fontSize: 13, lineHeight: 1.7 }}>
        <div className="resume-actions">
          <a href={CV_URL} download="Donnelly-Nyagoha-Amaitsa-CV.html">Download CV (HTML)</a>
          <a href={CV_URL} target="_blank" rel="noreferrer">Print / Save as PDF</a>
        </div>
        <div style={{ fontWeight: 700, fontSize: 15, color: "#f2f5f0" }}>{PROFILE.name}</div>
        <div style={{ color: "#9db096", marginBottom: 14 }}>{PROFILE.title}</div>
        <Section title="Education">
          <Item title="B.Sc. Computer Science | St. Paul's University, Nairobi Campus" period="September 2022 – November 2026" desc="" />
        </Section>
        <Section title="Experience">
          <Item 
            title="Software Developer | Embrace Media"
            period="Mar 2026 - Sept 2026"
            bullets={[
              "Designed and developed a Delivery Service System for Individuals, companies and shops, with order processing, dispatching, tracking and administrative workflows.",
              "Developed a Cleaning Service System to streamline service requests, customer management, worker assignment, scheduling and operational tracking.",
              "Integrated Google Maps and built RESTful APIs with Node.js and Express, implementing authentication, authorization and business logic.",
              "Designed and managed relational databases in PostgreSQL, implementing JWT-based authentication and role-based access control.",
            ]}
          />
          <Item
            title="IT Intern | United States International University - Africa"
            period="May 2025 - Aug 2025"
            bullets={[
              "Provided technical support for students and staff, and installed software needed by students and lecturers",
              "Installed and configured Kaspersky Antivirus on systems to ensure protection from Malware.",
              "Conducted internet troubleshooting and network configuration to resolve general connection issues.",
            ]}
          />
        </Section>
        <Section title="Professional Certifications">
          <Item
            title="ALX Africa | Software Engineering Program"
          />
          <Item
            title="OCI | Certified AI Foundations Associate"
          />
        </Section>
        <Section title="Skills / Proficiencies">
          {SKILL_CATEGORIES.map((s) => (
            <div key={s.category} style={{ marginBottom: 10 }}>
              <div style={{ color: "#f2f5f0", fontWeight: 500, fontSize: 12.5 }}>{s.category}</div>
              <div style={{ color: "#c2ccbf", fontSize: 12, lineHeight: 1.6, marginTop: 2 }}>{s.desc}</div>
            </div>
          ))}
        </Section>
      </div>
    );
  }

  if (app === "contact") {
    return (
      <div style={{ fontSize: 13 }}>
        <p style={{ marginTop: 0, color: "#c2ccbf" }}>Feel free to reach out — I usually reply within a day.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 14 }}>
          <ContactRow href={`mailto:${PROFILE.email}`} icon={<Mail size={15} />} label={PROFILE.email} />
          <ContactRow href={GITHUB_URL} icon={<Github size={15} />} label="github.com/donnellyCodes" />
          <ContactRow href={LINKEDIN_URL} icon={<Linkedin size={15} />} label="linkedin.com/in/donnelly-amaitsa" />
        </div>
      </div>
    );
  }

  if (app === "trash") {
    return (
      <div style={{ textAlign: "center", color: "#7c8c78", fontSize: 12.5, padding: "30px 10px" }}>
        <Trash2 size={30} style={{ marginBottom: 10, opacity: 0.5 }} />
        <div>Trash is empty.</div>
        <div style={{ marginTop: 4, color: "#5c6a58" }}>(no failed projects here — check about-me.txt for those)</div>
      </div>
    );
  }

  if (app === "settings") {
    return (
      <div style={{ fontSize: 13, color: "#c2ccbf" }}>
        <div style={{ marginBottom: 10 }}>Theme: <span style={{ color: "#87a556" }}>Mint-Y-Dark</span></div>
        <div style={{ marginBottom: 10 }}>Desktop: Cinnamon 6.0</div>
        <div>This is a portfolio, not a real OS — but doesn't it feel like one?</div>
      </div>
    );
  }

  if (app === "about-site") {
    return (
      <div style={{ fontSize: 12.5, color: "#c2ccbf", lineHeight: 1.7 }}>
        <p style={{ marginTop: 0 }}>
          This portfolio is styled after the Linux Mint Cinnamon desktop and built with React and hand-written CSS. No operating system was harmed in the making.
        </p>
        <p>Right click the desktop any time to change the wallpaper.</p>
        <a
          href={REPO_URL}
          target="_blank"
          rel="noreferrer"
          style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#87a556", cursor: "pointer", marginTop: 4, textDecoration: "none" }}>
            <Github size={15} /> View Source on GitHub
        </a>
      </div>        
    );
  }

  if (app === "photo") {
    return (
      <div style={{ textAlign: "center" }}>
        <img src="/portrait.jpg" alt={PROFILE.name} style={{ width: "100%", borderRadius: 8, border: "1px solid #3c453d" }} />
        <div style={{ marginTop: 12, fontSize: 13.5, fontWeight: 600, color: "#f2f5f0" }}>{PROFILE.name}</div>
        <div style={{ fontSize: 12, color: "#9db096", marginTop: 2 }}>{PROFILE.title} · {PROFILE.location}</div>
      </div>
    );
  }

  if (app === "achievements") {
    return (
      <div className="achievement-list" aria-label="Portfolio achievements">
        {ACHIEVEMENTS.map((achievement) => {
          const unlocked = unlockedAchievements.includes(achievement.id);
          return (
            <div className={`achievement-row${unlocked ? " unlocked" : ""}`} key={achievement.id}>
              <span className="achievement-mark" aria-hidden="true">{unlocked ? "✓" : "•"}</span>
              <div>
                <div className="achievement-title">{achievement.title}</div>
                <div className="achievement-description">{unlocked ? achievement.description : "???"}</div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (app === "terminal") return <Terminal onCommand={onTerminalCommand} />;

  return null;
}

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="project-card">
      <div className="project-card-heading">
        <Code2 size={15} color="#87a556" aria-hidden="true" />
        <h3>{project.name}</h3>
        <span className="project-extension">.{project.ext}</span>
      </div>
      <div className="project-preview" aria-label={`Illustrative workflow preview: ${project.previewSteps.join(" to ")}`}>
        <span className="project-preview-label">ILLUSTRATIVE WORKFLOW</span>
        <div className="project-preview-steps">
          {project.previewSteps.map((step, index) => (
            <React.Fragment key={step}>
              <span>{step}</span>
              {index < project.previewSteps.length - 1 && <span className="preview-arrow" aria-hidden="true">→</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
      <p className="project-summary">{project.desc}</p>
      <div className="project-tags" aria-label="Technology stack">
        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      <button
        className="project-details-toggle"
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((value) => !value)}
      >
        {expanded ? "Close case study" : "Explore case study"}
      </button>
      {expanded && (
        <div className="project-details">
          <div>
            <h4>Challenge</h4>
            <p>{project.challenge}</p>
          </div>
          <div>
            <h4>Approach</h4>
            <p>{project.approach}</p>
          </div>
          <div>
            <h4>Key capabilities</h4>
            <ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </div>
        </div>
      )}
      <div className="project-actions">
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noreferrer">
            <Github size={13} aria-hidden="true" /> Source code
          </a>
        )}
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            <ExternalLink size={13} aria-hidden="true" /> Live project
          </a>
        )}
      </div>
    </article>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 12, color: "#87a556", fontWeight: 600, borderBottom: "1px solid #3c453d", paddingBottom: 4, marginBottom: 8 }}>{title}</div>
      {children}
    </div>
  );
}
function Item({ title, period, desc, bullets }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5 }}>
        <span style={{ color: "#f2f5f0", fontWeight: 500 }}>{title}</span>
        <span style={{ color: "#7c8c78", whiteSpace: "nowrap", marginLeft: 10 }}>{period}</span>
      </div>
      {desc && <div style={{ color: "#9db096", fontSize: 12, marginTop: 2 }}>{desc}</div>}
      {bullets && bullets.length > 0 && (
        <ul style={{ margin: "5px 0 0", paddingLeft: 16, color: "#c2ccbf", fontSize: 12, lineHeight: 1.6 }}>
          {bullets.map((b, i) => (
            <li key ={i} style={{ marginBottom: 3 }}>{b}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
function ContactRow({ href, icon, label }) {
  return (
    <a className="contact-row" href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel={href.startsWith("mailto:") ? undefined : "noreferrer"}>
      <span style={{ color: "#87a556" }} aria-hidden="true">{icon}</span>{label}
    </a>
  );
}

/* Boot screen */
const BOOT_LINES = [
  "Booting Portfolio OS...",
  "[ OK ] Loading kernel modules",
  "[ OK ] Mounting / projects",
  "[ OK ] Starting cinnamon-session",
  `[ OK ] Welcome, ${PROFILE.name}`,
];

function BootScreen({ onDone}) {
  const [shown, setShown] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (shown < BOOT_LINES.length) {
      const t = setTimeout(() => setShown((s) => s + 1), 200);
      return () => clearTimeout(t);
    }
    const t2 = setTimeout(() => setFading(true), 350);
    const t3 = setTimeout(() => onDone(), 700);
    return () => { clearTimeout(t2); clearTimeout(t3); };
  }, [shown, onDone]);

  return (
    <div
    style={{
        width: "100%", height: "100vh", minHeight: 640, background: "#0c130d",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'Ubuntu Mono', monospace", color: "#87a556",
        opacity: fading ? 0 : 1, transition: "opacity 0.35s ease",
      }}
    >
      <div style={{ width: 420 }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 22 }}>
          <div style={{ width: 44, height: 44, borderRadius: 10, background: "#87a556", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 18, height: 18, background: "#0c130d", borderRadius: 4 }} />
          </div>
        </div>
        {BOOT_LINES.slice(0, shown).map((line, i) => (
          <div key={i} style={{ fontSize: 12.5, marginBottom: 4, opacity: i === shown - 1 ? 1 : 0.7 }}>
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}

function LockScreen({ onUnlock }) {
  const [now, setNow] = useState(new Date());
  const screenRef = useRef(null);

  useEffect(() => {
    screenRef.current?.focus();
    const timer = setInterval(() => setNow(new Date()), 1000 * 15);
    return () => clearInterval(timer);
  }, []);

  return (
    <main
      className="lock-screen"
      ref={screenRef}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          onUnlock();
        }
      }}
    >
      <div className="lock-screen-orbit lock-screen-orbit-one" aria-hidden="true" />
      <div className="lock-screen-orbit lock-screen-orbit-two" aria-hidden="true" />
      <div className="lock-screen-content">
        <div className="lock-clock" aria-label={now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}>
          {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </div>
        <div className="lock-date">
          {now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}
        </div>
        <div className="lock-user-card">
          <img className="lock-avatar" src="/portrait.jpg" alt={`${PROFILE.name} avatar`} />
          <div className="lock-user-name">{PROFILE.name}</div>
          <div className="lock-user-title">{PROFILE.title} · {PROFILE.location}</div>
          <button type="button" className="unlock-button" onClick={onUnlock}>
            Unlock desktop <span aria-hidden="true">→</span>
          </button>
          <div className="lock-hint">or press Enter</div>
        </div>
      </div>
      <div className="lock-screen-footer">PORTFOLIO OS <span>·</span> CINNAMON SESSION</div>
    </main>
  );
}

/* Mobile home-screen fallback */
function MobileHome({ onAppOpen, onTerminalCommand, unlockedAchievements }) {
  const [open, setOpen] = useState(null);
  const apps = ["about", "projects", "resume", "terminal", "contact", "about-site", "achievements"];

  return (
    <div
      style={{
        fontFamily: "'Ubuntu', 'Segoe UI', system-ui, sans-serif",
        width: "100%",
        height: "100dvh",
        position: "relative",
        overflow: "auto",
        background: "radial-gradient(1000px 600px at 30% 0%, #2e5c3e 0%, #1c3b28 40%, #0e2118 80%, #081611 100%)",
        color: "#dfe8de",
      }}
    >
      {/* status bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px 6px", fontSize: 13, color: "#e7ede4" }}>
        <span>{PROFILE.name}</span>
        <span>Portfolio OS</span>
      </div>

      {!open && (
        <>
          <div style={{ padding: "10px 18px 4px" }}>
            <div style={{ width: 64, height: 64, borderRadius: "50%", overflow: "hidden", border: "2px solid #87a556", marginBottom: 10 }}>
              <img src="/portrait.jpg" alt={PROFILE.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#f2f5f0" }}>{PROFILE.title}</div>
            <div style={{ fontSize: 12.5, color: "#9db096", marginTop: 2 }}>{PROFILE.location}</div>
          </div>
          <div className="mobile-app-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 18, padding: "28px 22px" }}>
            {apps.map((app) => {
              const meta = APP_META[app];
              const Icon = meta.icon;
              return (
                <button
                  key={app}
                  type="button"
                  aria-label={`Open ${meta.title}`}
                  onClick={() => { setOpen(app); onAppOpen(app); }}
                  style={{ background: "transparent", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, color: "#e7ede4", minWidth: 0, cursor: "pointer" }}
                >
                  <div style={{ width: 54, height: 54, borderRadius: 14, background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={26} strokeWidth={1.6} />
                  </div>
                  <span style={{ fontSize: 11.5 }}>{meta.title}</span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {open && (
        <div style={{ position: "absolute", inset: 0, background: "#232823", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "16px 16px 12px", borderBottom: "1px solid #3c453d" }}>
            <button type="button" onClick={() => setOpen(null)} style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 8, color: "#e7ede4", padding: "6px 12px", fontSize: 13 }}>
              ← Back
            </button>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#f2f5f0" }}>{APP_META[open].title}</span>
          </div>
          <div className="mint-scroll" style={{ flex: 1, overflowY: "auto", padding: 18 }}>
            <AppContent app={open} onTerminalCommand={onTerminalCommand} unlockedAchievements={unlockedAchievements} />
          </div>
        </div>
      )}
    </div>
  );
}

/* Terminal app */
function Terminal({ onCommand }) {
  const [lines, setLines] = useState([
    "Linux Mint 22 (Wilma) — portfolio-shell",
    "Type 'help' to see available commands.",
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView(); }, [lines]);

  const run = (cmdRaw) => {
    const cmd = cmdRaw.trim();
    const knownCommands = ["help", "whoami", "skills --list", "skills", "projects", "contact", "clear", "sudo hire-me"];
    if (knownCommands.includes(cmd)) onCommand?.(cmd);
    let out = [];
    if (cmd === "help") {
      out = ["Available commands:", "  whoami        — who I am", "  skills --list — my skills", "  projects      — list projects", "  contact       — how to reach me", "  clear         — clear the screen", "  sudo hire-me  — try it"];
    } else if (cmd === "whoami") {
      out = [`${PROFILE.name} — ${PROFILE.title}`, PROFILE.bio];
    } else if (cmd === "skills --list" || cmd === "skills") {
      out = SKILL_CATEGORIES.flatMap((s) => [` ${s.category}:`, ` ${s.desc}`]);
    } else if (cmd === "projects") {
      out = PROJECTS.map((p) => `  ${p.name}.${p.ext}  — ${p.desc}`);
    } else if (cmd === "contact") {
      out = [`  email: ${PROFILE.email}`, "  github: github.com/donnellyCodes", "  linkedin: linkedin.com/in/donnelly-amaitsa"];
    } else if (cmd === "clear") {
      setLines([]);
      return;
    } else if (cmd === "sudo hire-me") {
      out = ["[sudo] password for visitor: ", "Access granted. Redirecting to contact...", "→ " + PROFILE.email];
    } else if (cmd === "") {
      out = [];
    } else {
      out = [`command not found: ${cmd}`, "type 'help' for a list of commands"];
    }
    setLines((prev) => [...prev, "visitor@portfolio:~$ " + cmd, ...out]);
  };

  return (
    <div
      style={{ fontFamily: "'Ubuntu Mono', monospace", fontSize: 12.5, color: "#c8e6b8", background: "#151915", borderRadius: 5, padding: 12, minHeight: 220 }}
      onClick={(e) => e.currentTarget.querySelector("input")?.focus()}
    >
      {lines.map((l, i) => (
        <div key={i} style={{ whiteSpace: "pre-wrap", marginBottom: 2, color: l.startsWith("visitor@") ? "#87a556" : "#c8e6b8" }}>{l}</div>
      ))}
      <div style={{ display: "flex", color: "#87a556" }}>
        <span>visitor@portfolio:~$&nbsp;</span>
        <input
          aria-label="Terminal command"
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") { run(input); setInput(""); }
          }}
          style={{ background: "transparent", border: "none", outline: "none", color: "#e7ede4", flex: 1, fontFamily: "inherit", fontSize: "inherit" }}
        />
      </div>
      <div ref={bottomRef} />
    </div>
  );
}
