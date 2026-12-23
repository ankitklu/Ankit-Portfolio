// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for everything personal on the site.
// Facts come from: LinkedIn, GitHub, LeetCode (public stats), X, the résumé PDF
// and the project READMEs. Snapshot date: December 2026.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Ankit Kumar Mishra",
  first: "Ankit",
  role: "Software Engineer",
  company: "Rupeek",
  location: "Bengaluru, India",
  email: "ankit.klu.2022@gmail.com",
  headline:
    "SWE-1 at Rupeek · Finalist, JP Morgan Code for Good ’25 · Building Wavy · AI Backend Engineer · LeetCode Knight",
  // Words cycled in the hero sentence: “I build ___”.
  buildWords: ["AI-powered backends", "agentic systems", "consumer apps", "developer tools"],
  resumeUrl: "https://tinyurl.com/56ypz73m",
  snapshot: "December 2026",
};

export const links = {
  github: "https://github.com/ankitklu",
  linkedin: "https://www.linkedin.com/in/ankitkumarmishra060702/",
  leetcode: "https://leetcode.com/u/ankitkm1015/",
  x: "https://x.com/ANKITKM32823",
  codechef: "https://www.codechef.com/users/ankit32823",
  linkedinRecommendations: "https://www.linkedin.com/in/ankitkumarmishra060702/details/recommendations/",
  podcast: "https://www.youtube.com/watch?v=KKjFW3inwI8",
  // ── Wavy store listings ────────────────────────────────────────────────────
  // I could not find the public store URLs, so these are empty on purpose.
  // Paste the real links here and the buttons in the Wavy section turn into links.
  wavyAppStore: "",
  wavyPlayStore: "",
};

// The four numbers that open the page. Each one is verifiable.
export const heroStats = [
  { value: 1126, label: "LeetCode problems solved", sub: "Knight · top 4.4%" },
  { value: 1912, label: "Contest rating", sub: "43 contests attended" },
  { value: 9.64, decimals: 2, label: "CGPA, B.Tech CSE", sub: "KL University ’26" },
  { value: 0.5, decimals: 1, suffix: "%", prefix: "Top ", label: "JPMC Code for Good ’25", sub: "of 85,000 applicants" },
];

// ── Journey: the story in order. Drives both the timeline and the 3D flight. ──
// kind: edu | work | award | build | life
export const journey = [
  {
    when: "2008 — 2022",
    kind: "edu",
    title: "Delhi Public School, Damanjodi",
    text: "LKG to 12th (PCM-CS), 94.4% in 10th. Three-time state badminton player and two-time National School Games player — where the discipline comes from.",
  },
  {
    when: "Aug 2022",
    kind: "edu",
    title: "KL University — B.Tech CSE begins",
    text: "Computer Science & Engineering in Vijayawada. “I sat in the last bench and did what was required” — and started building on the side.",
  },
  {
    when: "Jul 2023",
    kind: "life",
    title: "Peer Mentor Lead",
    text: "Led a team of 27 peer mentors for Advanced OOP, then mentored Design & Analysis of Algorithms. First lesson in teaching what you just learned.",
  },
  {
    when: "Jun 2024",
    kind: "work",
    title: "GAOTek Inc. — remote internship, New York",
    text: "Landing UIs and search-efficiency fixes, then promoted to the main RFID team. Best Intern Award, 5,000 lines shipped, 20+ products deployed.",
  },
  {
    when: "Oct 2024",
    kind: "work",
    title: "LearnYard — Product Development Intern",
    text: "Wrote DSA course content (sliding window, line sweep, monotonic stack), designed the course page and managed four content interns.",
  },
  {
    when: "Feb 2025",
    kind: "work",
    title: "Aximos & LearnYard SWE — real backends",
    text: "Backend for Laundry Van, serving 4,000 users across Dubai. In parallel, a Plasmo Chrome extension and tRPC migrations at LearnYard.",
  },
  {
    when: "Jul 2025",
    kind: "award",
    title: "JP Morgan Code for Good — Finalist",
    text: "Top 0.5% of 85,000 applicants. Reached the final judging round at JPMorgan Chase, Hyderabad, as Team 28.",
  },
  {
    when: "Sep 2025",
    kind: "build",
    title: "LeetBuddy begins",
    text: "An AI coach for LeetCode: hint ladder, mock interviews, mistake memory and prompt evals running in CI.",
  },
  {
    when: "Nov 2025",
    kind: "work",
    title: "Rupeek — Software Engineer Intern",
    text: "Fintech, on-site in Bengaluru. Vulnerability assessment & penetration testing, plus the customer app and web portal.",
  },
  {
    when: "Jan 2026",
    kind: "build",
    title: "Wavy begins",
    text: "A self-initiated dating app. System architecture first, then the build. Today it is live on the App Store and Google Play.",
  },
  {
    when: "Mar 2026",
    kind: "work",
    title: "FrontStore Labs — AI Engineering Intern",
    text: "Retrieval-augmented generation and GenAI product work, remotely, while finishing the final semester.",
  },
  {
    when: "May 2026",
    kind: "edu",
    title: "Graduated — B.Tech CSE, CGPA 9.64",
    text: "Four years, every role won off-campus.",
  },
  {
    when: "Jun 2026",
    kind: "work",
    title: "Rupeek — SWE-1 (full-time)",
    text: "Converted to a full-time engineer. Owning the de-linking of loan renewals and the release revamp.",
  },
  {
    when: "Today",
    kind: "life",
    title: "Building, learning in public",
    text: "Shipping at Rupeek, growing Wavy, and documenting AI, backend and DSA study notes in the open.",
    now: true,
  },
];

// ── Experience: the detail behind the journey. ───────────────────────────────
export const experience = [
  {
    company: "Rupeek",
    role: "Software Engineer (SWE-1)",
    period: "Jun 2026 — Present",
    earlier: "Software Engineer Intern · Nov 2025 — Jun 2026",
    place: "Bengaluru · On-site",
    current: true,
    points: [
      "Owning the de-linking of loan renewals and the release revamp.",
      "Contributed to Rupeek’s customer application and web portal.",
      "Worked on vulnerability assessment & penetration testing (VAPT) tasks.",
    ],
    stack: ["Node.js", "Kotlin", "Fintech", "VAPT"],
  },
  {
    company: "Wavy",
    role: "Builder & Engineer",
    period: "Jan 2026 — Present",
    place: "Bengaluru · Self-initiated",
    current: true,
    points: [
      "Conceived, architected and shipped a dating app — live on the App Store and Google Play.",
      "Self-initiated; responsible for the system architecture and networking.",
    ],
    stack: ["System architecture", "Networking", "Mobile", "Product"],
  },
  {
    company: "FrontStore Labs",
    role: "AI Engineering Intern (Product)",
    period: "Mar 2026 — Jun 2026",
    place: "Remote",
    points: [
      "Built retrieval-augmented generation and GenAI features for a product team.",
      "Product work for FrontStore Labs, which is tied up with Banana Club.",
    ],
    stack: ["RAG", "Generative AI", "LLMs"],
  },
  {
    company: "LearnYard",
    role: "Software Engineer Intern",
    period: "Feb 2025 — Oct 2025",
    earlier: "Product Development Intern · Oct 2024 — May 2025",
    place: "UAE · Remote",
    points: [
      "Built a Plasmo Chrome extension (LearnYard Buddy) that tracks LeetCode progress by intercepting LeetCode’s API calls.",
      "Wrote the logic to migrate IndexedDB data through tRPC calls after a successful OAuth sign-in.",
      "As Product Intern: DSA course content (sliding window, line sweep, monotonic stack), course-page design, and managed four content interns.",
      "Received a letter of recommendation from the CEO.",
    ],
    stack: ["TypeScript", "Fastify", "tRPC", "Plasmo", "React"],
  },
  {
    company: "Aximos",
    role: "Backend Developer Intern",
    period: "Feb 2025 — May 2025",
    place: "Remote",
    points: [
      "Backend for Laundry Van, a smart laundry platform for 4,000 users across Dubai.",
      "Express REST APIs; admin modules for orders, reports and complaints; designed the database.",
      "Next.js frontend with 70% faster server-side rendering; RabbitMQ for messaging (+45% throughput under load).",
      "Deployed on AWS (S3, EC2, Lambda); Firebase for order notifications.",
    ],
    stack: ["Next.js", "Express", "MySQL", "RabbitMQ", "AWS"],
  },
  {
    company: "GAOTek Inc.",
    role: "SWE Intern → Main Team (RFID)",
    period: "Jun 2024 — Sep 2024",
    place: "New York, USA · Remote",
    points: [
      "Named Best Intern for the month; moved to the main RFID product team.",
      "Shipped 5,000 lines of code, built REST APIs and deployed 20+ products to the main branch.",
      "Improved search efficiency by 18% (Ajax) and built landing UIs that drew 24,000+ impressions.",
    ],
    stack: ["JavaScript", "Node.js", "React", "REST"],
  },
  {
    company: "Swiggy",
    role: "Campus Ambassador",
    period: "Feb 2024 — Apr 2024",
    place: "KL University",
    points: [
      "Supply-side growth on campus: surveyed nearby restaurants and shaped sales strategy.",
    ],
    stack: ["Growth", "Leadership"],
  },
  {
    company: "KL University",
    role: "Peer Mentor Lead",
    period: "Jul 2023 — Apr 2024",
    place: "Vijayawada",
    points: [
      "Led 27 peer mentors for Advanced OOP; mentored DAA and helped plan the course.",
      "Recommended by Dr. Dinesh Kumar Anguraj, Associate Professor, for proactiveness and leadership.",
    ],
    stack: ["Java", "DSA", "Mentoring"],
  },
];

export const education = [
  {
    school: "KL University",
    place: "Vijayawada, Andhra Pradesh",
    degree: "B.Tech — Computer Science & Engineering",
    period: "Aug 2022 — May 2026",
    big: { value: 9.64, decimals: 2, label: "CGPA" },
    notes: [
      "Swiggy Campus Ambassador · Student Peer Mentor Lead",
      "Coursework: Advanced OOP, Data Structures & Algorithms, Operating Systems, Computer Networks, DBMS, Prompt Engineering",
    ],
  },
  {
    school: "Delhi Public School, Damanjodi",
    place: "Odisha",
    degree: "PCM-CS · CBSE, LKG to 12th",
    period: "2008 — 2022",
    big: { value: 94.4, decimals: 1, suffix: "%", label: "10th" },
    notes: [
      "12th: 84.2% — Maths 92, Physics 91",
      "3× state badminton player · 2× National School Games · District Rank 1",
    ],
  },
];

export const certifications = [
  { name: "Low Level System Design", by: "LearnYard", when: "Jun 2025" },
  { name: "MongoDB Associate Developer (Java)", by: "MongoDB", when: "May 2025" },
  { name: "Salesforce AI Associate", by: "Salesforce", when: "Nov 2024" },
  { name: "Oracle Certified Professional: Java SE 11 Developer", by: "Oracle", when: "Jul 2024" },
  { name: "Be10x Certified Prompt Engineer", by: "Be10x" },
  { name: "Java DSA Course", by: "Apna College" },
  { name: "React.js", by: "Coursera" },
];

// Recommendations received on LinkedIn, newest first. The text is copied exactly as the
// authors wrote it (including their wording and punctuation); only the job titles are
// shortened. Each string in `text` is one paragraph. Snapshot: December 2026.
export const recommendations = [
  {
    id: "pratham",
    name: "Pratham Sharma",
    role: "SWE 1 @ Cyble (YC W21) · ex-Zomato",
    relation: "Mentor",
    date: "Sep 18, 2026",
    text: [
      "Ankit is a strong problem solver with excellent DSA and algorithmic skills. What stands out is his curiosity and constant drive to learn, take on challenging problems, and deliver impactful solutions. I’m confident enough he’ll be a great addition to any engineering team to deliver high impactful things !!!!",
    ],
  },
  {
    id: "karthik",
    name: "Karthik Pindi",
    role: "Analog Layout Intern @ Texas Instruments",
    relation: "Managed Ankit directly",
    date: "Aug 6, 2025",
    text: [
      "I had the pleasure of working with Ankit on the LaundryVan application, where he showcased exceptional skills in both development and problem-solving. Ankit is not only technically strong but also brings a sharp competitive programming mindset that makes him stand out.",
      "He consistently delivers clean, efficient code and takes ownership of his tasks with full responsibility. His ability to quickly understand complex problems and implement effective solutions was a huge asset to our team.",
      "Ankit is a reliable, driven, and talented individual. I look forward to collaborating on more projects with him in the future.",
    ],
  },
  {
    id: "mitesh",
    name: "Mitesh Paliwal",
    role: "Backend Developer · Intern @ Aximos",
    relation: "Worked with Ankit on the same team",
    date: "Aug 4, 2025",
    text: [
      "It was my pleasure to collaborate with Ankit Kumar Mishra on a comprehensive web project for various clients. Ankit was a pivotal team member, showcasing exceptional skills in both front-end and back-end development. His dedication to learning and his agility in quickly adapting to new technologies were instrumental to our success.",
      "Beyond his technical expertise, Ankit is an incredibly reliable and punctual professional. He has a strong grasp of data structures and algorithms, which he applies effectively in his work. He consistently delivered on his promises, and his positive, enthusiastic attitude made him a great partner to work with.",
      "I highly recommend Ankit for his technical acumen and professional integrity.",
    ],
  },
  {
    id: "kunal",
    name: "Kunal Shaw",
    role: "SDE-1 @ Peepalco (Coinswitch & Lemonn)",
    relation: "Managed Ankit directly",
    date: "Feb 26, 2025",
    text: [
      "Ankit is dedicated, hardworking, and showcases strong problem-solving, presentation skills, and professionalism. He contributes by creating clear and understandable DSA content for LearnYard's DSA Page. He is punctual and maintains a strong work ethic.",
    ],
  },
  {
    id: "kamran",
    name: "Md Kamran",
    role: "Systems Engineer @ TCS",
    relation: "Managed Ankit directly",
    date: "Feb 26, 2025",
    text: [
      "Ankit reported to me and consistently demonstrated dedication and hard work. His problem-solving abilities and presentation skills were impressive throughout his tenure. He was punctual in attending meetings and maintained a professional approach to his responsibilities. I highly recommend Ankit for any software development role.",
    ],
  },
  {
    id: "tippu",
    name: "Tippu Sulthan",
    role: "MHLS Advisor @ Amazon",
    relation: "Senior to Ankit, not his direct manager",
    date: "Sep 14, 2024",
    text: [
      "I Highly Recommend Ankit as a passionate software developer. Their exceptional problem-solving skills and eagerness to learn made him an invaluable asset to the team.",
    ],
  },
  {
    id: "dinesh",
    name: "Dr. Dinesh Kumar Anguraj",
    role: "Associate Professor, KL University · SMIEEE",
    relation: "Mentor",
    date: "Jan 21, 2024",
    text: [
      "I met Ankit as a Peer Mentor for the course which I have handled, he is much proactive with Good Leadership qualities. His skillsets speaks about his interest and involvement towards learning emerging technologies. All the best Ankit!",
    ],
  },
];
