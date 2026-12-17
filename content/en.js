// English content, translated from content/ja.js. Keep both files in sync.
const en = {
  lang: "en",
  meta: {
    title: "Huynh Ngoc Thanh Long | Backend Engineer (aspiring Bridge SE)",
    description:
      "Nearly 2 years of development experience. I aim to be an engineer who reads Japanese design documents and bridges Japanese clients and development teams.",
  },
  switchTo: { label: "日本語", href: "/ja/", hreflang: "ja" },
  hero: {
    role: "Backend Engineer (aspiring Bridge SE)",
    name: ["Huynh Ngoc", "Thanh Long"],
    lead: "I have nearly 2 years of development experience. I aim to be an engineer who reads Japanese design documents and bridges Japanese clients and development teams.",
    now: "Preparing to move to Japan. Studying generative AI and conversational Japanese.",
    github: "View GitHub",
    photoAlt: "Profile photo of Huynh Ngoc Thanh Long",
  },
  skills: {
    title: "Tech, Experience & Languages",
    techTitle: "Tech",
    tech: [
      ["Programming languages", "C#, Java, JavaScript, Dart, C/C++ (basics)"],
      ["Frameworks", "ASP.NET Web API, Intra-mart, Flutter, Next.js (learning)"],
      ["Databases", "MS SQL Server, XML, MySQL, PostgreSQL"],
      ["Environment & tools", "Docker, Digital Ocean, Firebase, Git, RESTful API, JWT, Postman"],
    ],
    expTitle: "Experience",
    exp: [
      "Nearly 2 years of development experience as a junior developer. I have worked across the whole development flow, from screen formats (front end) to the back end, so my experience is not limited to the back end. Developed systems for regional banks in Japan as offshore development.",
      "Read Japanese design documents (API, tables, screens) and clarified ambiguous requirements by confirming them. Wrote detailed test cases and unit tests.",
      "In my graduation project, I served as team leader, BA, back-end developer and mobile app developer.",
      "Through training in Tokyo, I came to understand Japanese workplace culture, including horenso (reporting, contacting and consulting).",
    ],
    strengthTitle: "Strengths",
    strengths: [
      "I see work through to completion responsibly and cooperatively, even under tight schedules and pressure.",
      "When I face unfamiliar problems, I use a logical approach to find the cause and resolve it quickly.",
      "I can use the latest generative AI tools, such as Claude and Gemini, effectively in development and research.",
    ],
    langTitle: "Languages",
    langs: [
      ["Japanese", "JLPT N4 certified. I took the N2 in December 2026 and am waiting for the result."],
      ["English", "Equivalent to IELTS 6.5 (can read technical documents and handle business chat)."],
    ],
  },
  edu: {
    title: "Education",
    items: [{ when: "Oct 2020 – Dec 2024", title: "FPT University", org: "Software Engineering" }],
  },
  work: {
    title: "Work history",
    items: [
      {
        when: "Nov 2026 – Present",
        title: "Freelance",
        org: "System development for Gia Phát",
        bullets: [
          "Solely in charge of an order and receivables/payables management system for a printing company, from design to development and deployment.",
        ],
      },
      {
        when: "Apr 2025 – Nov 2026",
        title: "ISB Vietnam",
        org: "Software Engineer (Backend)",
        bullets: [
          "Developed systems for regional banks in Japan as an offshore project for NTT Data, using Intra-mart, Java, PostgreSQL and more.",
          "Worked in a clean room, connecting remotely to Japan.",
        ],
      },
    ],
  },
  projects: {
    title: "Projects",
    teamLabel: "Team",
    roleLabel: "Role",
    techLabel: "Tech",
    items: [
      {
        num: "01",
        title: "System for regional banks in Japan",
        sub: "ISB Vietnam / NTT Data offshore development",
        meta: "Apr 2025 – Nov 2026",
        team: "6 members",
        role: "System Engineer (development member)",
        bullets: [
          "Developed workflow features that automate internal request and approval flows, using Intra-mart, Java and jQuery.",
          "Designed the PostgreSQL database and implemented SQL, automated unit tests with JUnit, and handled bugs found in integration testing.",
          "Implemented data viewing by head-office and branch permissions, register / update / delete / approve functions, and report output (PDF, HTML, AWS S3 integration).",
          "Cut the load time of a screen showing 1 million records from 1–3 minutes to 0.3–1 second with advanced SQL, while keeping security intact.",
        ],
        tech: "Java, Intra-mart, jQuery, PostgreSQL, JUnit, SVN, Redmine",
      },
      {
        num: "02",
        title: "Order and receivables/payables management system for Gia Phát (printing company)",
        sub: "Freelance project",
        meta: "Nov 2026 – Present",
        team: "1 member",
        role: "Full-stack (BA, development, testing)",
        bullets: [
          "Order flow from the design department to the printing department, with automatic status updates across departments. Management screens for accounting and the company president.",
          "Helped the company cut costs by tens of millions of VND and moved from manual work to digital.",
          "The management system is in production. The company introduction site is under development.",
        ],
        tech: "Next.js, React (developed with Claude Code)",
      },
      {
        num: "03",
        title: "Vest Tour (made-to-measure suit service)",
        sub: "FPT University graduation project",
        team: "4 members (front end: 2, back end: 1, team leader (concurrent): 1)",
        role: "Team Leader / Back-end & Mobile Engineer",
        bullets: [
          "RESTful API on a 3-tier architecture, JWT authentication, role-based authorization, PayPal payment, OTP and email notifications via SMTP, and measurement data management.",
          "Deployed to Digital Ocean with Docker. Image storage and push notifications with Firebase.",
          "The review panel called it a good project and praised delivering both web and mobile app. As a university assignment, it had no real-store trial and won no awards.",
        ],
        tech: "ASP.NET Web API, Flutter (Dart), MS SQL Server, Docker, Digital Ocean, Firebase",
      },
    ],
  },
  stats: {
    title: "Highlights",
    items: [
      {
        big: ["1–3 min", "→", "0.3–1 s"],
        text: "Load time of a screen showing 1 million records (advanced SQL improved performance while keeping security intact).",
        bars: { before: "Before: 1–3 min", after: "After: 0.3–1 s", note: "*Bar lengths show the approximate time ratio" },
      },
      { big: ["Millions", "of users"], text: "Scale of the system for regional banks in Japan.", dots: true },
      { big: ["Tens of millions", "of VND"], text: "Cut costs for Gia Phát (printing company) by moving from manual work to digital." },
    ],
  },
  footer: { copy: "© 2026 Huynh Ngoc Thanh Long" },
};

export default en;
