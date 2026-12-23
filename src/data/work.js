// Projects, skills, recognition, LeetCode numbers and the learning repos.

// ── Featured projects ────────────────────────────────────────────────────────
// category: ai | backend | fullstack | extension  (used by the filter chips)
// repo.visibility "private": the GitHub link is hidden and a note is shown instead.
export const projects = [
  {
    id: "leetbuddy",
    featured: true,
    title: "LeetBuddy-AI",
    kicker: "AI coach · Chrome extension + API + portal",
    year: "2025–26",
    categories: ["ai", "extension", "backend"],
    blurb:
      "A LeetCode companion that coaches instead of spoils: a three-level hint ladder, an AI mock interviewer, a Coach agent that reads your real practice data, and a memory of why your submissions fail.",
    highlights: [
      "Coach agent on Gemini function-calling with 8 read-only tools, user-scoped, and a facts-check that flags any number it can’t trace.",
      "“Solved this before?” uses embeddings + MongoDB Atlas Vector Search to retrieve your own accepted solutions, then RAG-explains the match.",
      "Prompt evals with an LLM judge (itself validated against known-good and decoy answers) gate pull requests in GitHub Actions.",
      "Mock interviews with phase tracking, complexity probes and a rubric-scored write-up; hire signal computed in code, not by the model.",
    ],
    stack: ["Plasmo", "TypeScript", "Express", "MongoDB", "Gemini", "BullMQ", "Redis", "React", "Vite", "Recharts"],
    repo: { url: "https://github.com/ankitklu/LeetBuddy-AI", visibility: "private" },
  },
  {
    id: "ai-eval",
    title: "AI Evaluation Agent",
    kicker: "Python · agent evaluation harness",
    year: "2026",
    categories: ["ai"],
    blurb:
      "A tool-using agent plus a DeepEval harness that grades it the way you would review an engineer: did it finish the task, was the plan good, did it follow it, how many steps did it waste?",
    highlights: [
      "Metrics for task completion, plan quality, plan adherence and step efficiency.",
      "Tool-correctness and argument-correctness checks on every tool call.",
      "Answer-correctness scoring against a dataset of reference tasks.",
    ],
    stack: ["Python", "DeepEval", "LangChain", "Groq", "Gemini", "uv"],
    repo: { url: "https://github.com/ankitklu/AI_Evaluation_Agent", visibility: "public" },
  },
  {
    id: "nomadiq",
    title: "Nomadiq — Intelligent Nomad",
    kicker: "LangGraph · multi-agent trip planner",
    year: "2026",
    categories: ["ai", "backend"],
    blurb:
      "Describe a trip in plain English — “7 days in Luxembourg from Delhi under ₹10 lakhs” — and four agents search live flights, research hotels, draft the itinerary and merge it into one plan.",
    highlights: [
      "LangGraph pipeline: flights → hotels → itinerary → final plan, with a progress card per step.",
      "Live flight data from Aviationstack; hotel research via Tavily; Groq for fast LLM responses.",
      "PostgreSQL checkpointer gives each thread memory for follow-up questions; PDF export.",
    ],
    stack: ["LangGraph", "FastAPI", "Groq", "Tavily", "PostgreSQL", "Python"],
    repo: { url: "https://github.com/ankitklu/Nomadiq-Intelligent-Nomad", visibility: "public" },
  },
  {
    id: "logicopilot",
    title: "LogiCopilot",
    kicker: "AI copilot · logistics",
    year: "2026",
    categories: ["ai"],
    // TODO(ankit): I could not read this repo (it is private), so this blurb is deliberately short.
    // Replace it with two or three real sentences and a few highlights.
    blurb: "An AI copilot for logistics workflows. The source is private — ask me for a walkthrough.",
    highlights: [],
    stack: ["AI", "Copilot"],
    repo: { url: "https://github.com/ankitklu/LogiCopilot", visibility: "private" },
  },
  {
    id: "connect4",
    title: "Connect 4 — Multiplayer",
    kicker: "Real-time game · WebSockets",
    year: "2025",
    categories: ["backend", "fullstack"],
    blurb:
      "A real-time Connect Four with automatic matchmaking, a minimax bot that steps in when nobody joins, and a persistent leaderboard. Built as a backend engineering assignment.",
    highlights: [
      "Matchmaking waits 10 seconds, then a minimax + alpha-beta bot joins.",
      "30-second reconnection window after a disconnect.",
      "Game analytics (moves, wins, durations) and a MongoDB leaderboard.",
    ],
    stack: ["Node.js", "Socket.IO", "MongoDB", "React", "TypeScript"],
    repo: { url: "https://github.com/ankitklu/Connect-4-Multiplayer-Game", visibility: "public" },
    live: "https://ankit-emitrr-backend-assignment-klu.vercel.app/",
  },
  {
    id: "maas",
    title: "MaaS — Mobility as a Service",
    kicker: "Microservices · ride-hailing",
    year: "2025",
    categories: ["backend", "fullstack"],
    blurb:
      "A ride-hailing platform with full Captain and User roles, split into microservices that talk over RabbitMQ so each part can scale on its own.",
    highlights: [
      "Microservice architecture with RabbitMQ for inter-service messaging.",
      "Separate Captain and User flows; Redis caching; Dockerised.",
      "React + Vite + shadcn/ui + GSAP frontend.",
    ],
    stack: ["Express", "RabbitMQ", "MongoDB", "Redis", "Docker", "React"],
    repo: { url: "https://github.com/ankitklu/MaaS", visibility: "public" },
  },
  {
    id: "chatapp",
    title: "ChatApp",
    kicker: "Real-time messaging",
    year: "2024",
    categories: ["fullstack"],
    blurb:
      "A WhatsApp-style chat with real-time listeners, file sharing, profile updates and light/dark themes, hosted on Firebase.",
    highlights: [
      "Firestore listeners for live messaging and OAuth sign-in.",
      "Deployed on Firebase Hosting.",
    ],
    stack: ["React", "Vite", "Tailwind", "Firebase", "Firestore"],
    repo: { url: "https://github.com/ankitklu/ChatApp", visibility: "public" },
    live: "https://whatsapp-clone-1985c.web.app/",
  },
];

// Smaller shipped things, listed as one line each.
export const alsoShipped = [
  { name: "WellMind ML", note: "Predicts a mental-health score — random forest, FastAPI, Pydantic", year: "2026" },
  { name: "Laundry Van", note: "Smart laundry platform for Dubai (Aximos)", year: "2025", url: "https://laundryvan.ae/" },
  {
    name: "LearnYard Buddy",
    note: "Chrome extension tracking LeetCode progress",
    year: "2025",
    url: "https://chromewebstore.google.com/detail/learnyard/njkmbgpconjiffkpeeidkafjddomblbm",
  },
  { name: "HarmonySTAY", note: "Campus guest-house management, role-based auth", year: "2024", url: "https://github.com/ankitklu/hotel-management-system" },
  { name: "PassOP", note: "Full-stack password manager", year: "2024", url: "https://github.com/ankitklu/Password-Manager" },
  { name: "Automated File Manager", note: "Node.js script that sorts a messy folder and draws its tree", year: "2024", url: "https://github.com/ankitklu/Automated_File_Manager" },
  { name: "News Monkey", note: "React news reader on the News API", year: "2023", url: "https://github.com/ankitklu/newsapp" },
];

// ── Skills: grouped by what they are used for. ───────────────────────────────
export const skills = [
  {
    title: "Languages",
    blurb: "Java is home turf — 1,108 of my LeetCode solves.",
    items: ["Java", "TypeScript", "JavaScript", "Python", "Kotlin", "C / C++", "SQL"],
  },
  {
    title: "Backend & APIs",
    blurb: "Services that stay up, talk clearly and scale sideways.",
    items: ["Node.js", "Express", "Fastify", "tRPC", "Spring Boot", "REST", "GraphQL", "WebSockets", "Microservices"],
  },
  {
    title: "AI & Agents",
    blurb: "LLM products with fallbacks, evals and guardrails — not demos.",
    items: ["LLMs", "RAG", "Agentic AI", "LangGraph", "MCP", "LLM gateways", "Evals (DeepEval)", "AI security", "Vector search", "FastAPI"],
  },
  {
    title: "Data & Messaging",
    blurb: "The boring, important layer.",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "RabbitMQ", "BullMQ", "Firebase"],
  },
  {
    title: "Frontend & Mobile",
    blurb: "Enough product taste to ship interfaces people enjoy.",
    items: ["React", "Next.js", "Vite", "Tailwind", "shadcn/ui", "Framer Motion", "Three.js", "Plasmo", "Jetpack Compose"],
  },
  {
    title: "Cloud, Security & Craft",
    blurb: "Shipping it safely, and knowing the fundamentals underneath.",
    items: ["AWS (S3, EC2, Lambda)", "Docker", "GitHub Actions", "VAPT", "System design", "LLD", "DSA", "OS · DBMS · Networks"],
  },
];

export const exploring = [
  "Agent harness engineering",
  "Loop engineering",
  "LLM gateways & routing",
  "AI security",
  "Agentic memory",
  "MCP servers",
];

// ── Recognition ──────────────────────────────────────────────────────────────
export const hackathon = {
  name: "Code for Good",
  by: "JPMorgan Chase",
  year: "2025",
  place: "Final round at JPMorgan Chase, Hyderabad",
  team: "Team 28",
  big: "0.5%",
  bigNote: "of 85,000 applicants",
  text:
    "Selected from 85,000 applicants — the top 0.5% — and went through to the final judging round, held at JPMorgan Chase’s Hyderabad office.",
};

export const recognition = [
  { title: "Best Intern Award", by: "GAOTek Inc., New York", note: "Named best SDE intern by the squad leader." },
  { title: "Letter of Recommendation", by: "CEO, LearnYard", note: "Issued by Mohammad Fraz, Jul 2025." },
  { title: "CodeChef Starters", by: "2024: rank 134 / 15,000", note: "Starters 131. Also rank 328 in Starters 105 (2023). 3★ coder." },
  { title: "LeetCode Knight", by: "Top 4.4% globally", note: "Rating 1912 across 43 contests; 500-day badge." },
  { title: "Offers, all off-campus", by: "Rupeek · LearnYard · GAOTek · Aximos …", note: "Every role was won without campus placement." },
];

// ── LeetCode: public stats as of Dec 2026 ────────────────────────────────────
export const leetcode = {
  handle: "ankitkm1015",
  solved: 1126,
  total: 4152,
  rating: 1912,
  topPercent: 4.4,
  contests: 43,
  globalRank: 38293,
  participants: 896435,
  // Easy → Hard, validated ordinal ramp (one hue, light → deep).
  difficulty: [
    { name: "Easy", solved: 415, of: 982, color: "#ffd3a0" },
    { name: "Medium", solved: 628, of: 2166, color: "#ff9355" },
    { name: "Hard", solved: 83, of: 1004, color: "#e5482a" },
  ],
  topics: [
    { name: "Array", n: 653 },
    { name: "String", n: 268 },
    { name: "Hash Table", n: 253 },
    { name: "Sorting", n: 168 },
    { name: "Math", n: 158 },
    { name: "Greedy", n: 150 },
    { name: "Dynamic Programming", n: 125 },
    { name: "Depth-First Search", n: 116 },
    { name: "Tree", n: 103 },
    { name: "Two Pointers", n: 102 },
  ],
  badges: ["Knight", "500-day", "365-day", "200-day ’25", "100-day ’25", "Annual ’24", "200-day ’24", "100-day ’24"],
  languages: [{ name: "Java", n: 1108 }],
};

// ── Learning in public ───────────────────────────────────────────────────────
export const learning = [
  {
    repo: "AI_prep",
    url: "https://github.com/ankitklu/AI_prep",
    stars: 5,
    lang: "Python",
    updated: "Dec 2026",
    title: "AI Prep",
    text: "Machine learning, deep learning, GenAI and agentic AI — plus production-grade AI systems with caching, fallbacks, load balancing, security and evaluators.",
    topics: ["Agentic AI", "LLM gateways", "AI security", "Evals", "MCP", "Harness engineering", "NLP"],
  },
  {
    repo: "backend_prep",
    url: "https://github.com/ankitklu/backend_prep",
    stars: 8,
    lang: "TypeScript",
    updated: "Oct 2026",
    title: "Backend Prep",
    text: "Hands-on practice with Express, Fastify and tRPC, then the layers that make backends real: auth, Redis, RabbitMQ, microservices, WebSockets and system design.",
    topics: ["Fastify", "tRPC", "Redis", "RabbitMQ", "Microservices", "WebSockets", "System design"],
  },
  {
    repo: "DSA_prep",
    url: "https://github.com/ankitklu/DSA_prep",
    stars: 5,
    lang: "Java",
    updated: "Aug 2026",
    title: "DSA Prep",
    text: "Daily data-structures-and-algorithms practice in Java: LeetCode problems of the day, Striver’s and Fraz’s sheets and contest problems.",
    topics: ["Java", "LeetCode POTD", "Striver A2Z", "Fraz sheet", "Contests"],
  },
  {
    repo: "Android_Dev",
    url: "https://github.com/ankitklu/Android_Dev",
    stars: 2,
    lang: "Kotlin",
    updated: "Jan 2026",
    title: "Android Dev",
    text: "Kotlin and Android from fundamentals up: Jetpack Compose, MVVM, coroutines, Retrofit, navigation and Google auth.",
    topics: ["Jetpack Compose", "MVVM", "Coroutines", "Retrofit", "Navigation"],
  },
];

export const xPost = {
  date: "Oct 18",
  text: "pheww… this is how a Prod Ready Chatbot should look like. One of the projects I have been working upon somewhere. Gave it Fallbacks, Caching Invalidators, Load Balancing, Smart Routing, Guardrails and Observability.",
  tags: ["#AI", "#SystemDesign", "#buildinpublic", "#LearningInPublic"],
};

export const podcast = {
  id: "KKjFW3inwI8",
  title: "Rupeek Internship Off-Campus — Complete Hiring Process & Interview Insights",
  show: "Tech Insights · Ep. 23",
  host: "Gaurav Gupta",
  url: "https://www.youtube.com/watch?v=KKjFW3inwI8",
};
