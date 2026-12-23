// Everything on the page comes from this file, and everything in this file comes from the resume.
export type Role = { id: string; company: string; title: string; from: string; to: string | null; about?: string; bullets: string[] };
export type Project = { name: string; did: string; stack: string; image: string; links: [string, string][] };

export const me = {
  name: "Atharv Bajpai",
  title: "Lead Frontend Engineer",
  location: "Noida, India",
  email: "atharvbajpai07@gmail.com",
  phone: "+91 6306682367",
  linkedin: "https://linkedin.com/in/atharv-bajpai",
  github: "https://github.com/atharvbajpai07",
  resume: "/Atharv_Bajpai_Resume.pdf",
  summary:
    "Frontend lead with 4+ years building React, Next.js and React Native products across fintech, travel, media and the creator economy. Led frontend for a team of 6, shipped a React Native app to the App Store and Google Play, built data pipelines and analytics dashboards used by company leadership, and delivered production websites for media, venture and healthcare clients. Hands-on with APIs in Python, Java and Node.js. Immediate joiner.",
};

export const education = {
  college: "Chitkara University, Himachal Pradesh",
  degree: "B.E. in Computer Science",
  years: "Aug 2018 – May 2022",
  cgpa: "9.46",
};

export const achievements = [
  "Full Stack Web Development, upGrad (HTML, CSS, JavaScript, React, Node.js, databases, deployment)",
  "CodeChef competitive programming: 3-star rating",
  "HackerRank problem solving: 4-star rating",
];

export const numbers: [string, string][] = [
  ["1.4M", "influencers and celebrities covered by data pipelines I built"],
  ["500K+", "monthly interactions on Born to Create (Google Analytics)"],
  ["1,00,000+", "users on the Finmania olympiad platform"],
  ["6", "person team whose frontend I led on Bruised Passports"],
];

export const skillGroups: [string, string[]][] = [
  ["Frontend & mobile", ["React", "Next.js", "React Native", "Flutter", "Capacitor", "TypeScript", "JavaScript", "Vue.js", "Redux", "React Query", "Material UI", "Tailwind CSS", "HTML5", "CSS3", "Webflow", "WordPress"]],
  ["Backend & data", ["Node.js", "Python", "Django", "FastAPI", "Java", "REST APIs", "Strapi", "Dagster", "DLT", "RabbitMQ", "MongoDB"]],
  ["Quality & performance", ["Jest", "React Testing Library", "Core Web Vitals", "Lighthouse", "SEO", "Micro-frontends", "Git", "CI/CD", "Docker", "Vercel"]],
  ["AI in the browser", ["Hugging Face", "Transformers.js", "ONNX Runtime Web"]],
];

export const roles: Role[] = [
  {
    id: "almaari", company: "Almaari", title: "Lead Frontend Engineer", from: "2026-07", to: null,
    about: "Early-stage AI wardrobe and stylist app · equity role",
    bullets: [
      "Lead frontend for an AI wardrobe and personal-stylist app: users photograph their clothes, the app catalogues each piece, suggests outfits for weather and occasion, and renders them with virtual try-on.",
      "Built the first Android app in React 19, TypeScript, Tailwind CSS and Capacitor, wiring about 50 REST API integrations, native camera, Google sign-in and notifications, and shipped it as an installable APK.",
      "Rebuilt the app in Flutter with a team of developers: implemented the 32-screen redesign, a token wallet, try-on photo management and a colour-analysis feature (daily limits, wardrobe colour fit, history).",
      "Prototyped the AI features: background removal and clothing classification with Hugging Face models in React Native, and in the browser with Transformers.js and ONNX Runtime Web.",
    ],
  },
  {
    id: "freelance", company: "Freelance", title: "Frontend Developer", from: "2026-07", to: null,
    bullets: [
      "Built the GOIT360 digital marketing agency website in React and handled its on-page SEO.",
      "Built a React and TypeScript portfolio site for a physician, Dr. Aryushi Bhardwaj, deployed on Vercel.",
    ],
  },
  {
    id: "can", company: "Collective Artists Network", title: "Senior Software Engineer", from: "2024-09", to: "2026-06",
    about: "Media, creator economy and venture group · Bengaluru",
    bullets: [
      "Led frontend on the Bruised Passports travel app (React Native, iOS and Android, Strapi CMS) in a team of 6; took it from inactive to stable store releases, tested core flows with React Testing Library and tuned bundle size and caching.",
      "Built the Born to Create influencer platform (Next.js, Django) with creator dashboards and campaign UIs, reaching 500,000+ monthly interactions.",
      "Built about 60% of the Collective Creative Labs website (Next.js, React, headless CMS) with an external team.",
      "Built 30+ pages of the Collective Artists Network website in WordPress and the Gruhas Collective Fund website from scratch in Webflow.",
      "Built the data ingestion jobs, pipelines and analytics table schemas (Python, DLT, Dagster, RabbitMQ) for a creator-analytics platform covering 1.4 million influencers and celebrities.",
      "Built a React analytics dashboard that leadership and the board used to track performance across the group’s acquired companies.",
      "Improved load times by ~50% on media-heavy marketing sites with a Core Web Vitals and SEO playbook.",
    ],
  },
  {
    id: "goit", company: "Guardians of IT", title: "Freelance Frontend Developer", from: "2023-09", to: "2024-08",
    bullets: [
      "Delivered Shiv Exports: a Vue.js website plus iOS and Android apps, writing the APIs in Java and FastAPI.",
      "Built campaign UIs and dashboards in React and TypeScript that lifted client conversion by ~60%.",
      "Reached 95+ Lighthouse scores on every project and cut development time ~30% with reusable component libraries.",
    ],
  },
  {
    id: "muvin", company: "muvin (fintech)", title: "Frontend Software Engineer", from: "2022-07", to: "2023-08",
    about: "Youth neobank, since closed · Bengaluru",
    bullets: [
      "Built the Video KYC flow and the UPI payment integration for the wallet in React Native (iOS and Android), writing the Java APIs behind them; UPI transactions became ~40% more efficient.",
      "Secured UPI payments with SIM binding and a QR scanner for device verification.",
      "Owned the wallet journeys end to end (onboarding, KYC, payments, offers) using React, TypeScript, Tailwind CSS, Redux, Hooks and Context API.",
      "Built Finmania, a micro-frontend olympiad platform in TypeScript, serving 1,00,000+ users with 99.9% uptime at peak.",
      "Built the internal back-office CMS alone in Material UI; led 4 interns (2 frontend, 2 backend) who built most of the app.",
    ],
  },
  {
    id: "intern", company: "muvin (fintech)", title: "Frontend Developer Intern", from: "2021-05", to: "2022-06",
    bullets: [
      "Cut page size and improved load speed by ~30% with lazy loading, CDN tuning and TypeScript, for users on low-bandwidth networks.",
      "Turned Figma mockups into pixel-perfect, responsive, cross-device pages in React.",
      "Broke legacy monolithic components into modular React patterns, speeding up feature delivery for the wallet team.",
    ],
  },
];

export const projects: Project[] = [
  { name: "Bruised Passports", did: "Led frontend and APIs, team of 6. Live in both stores.", stack: "React Native · Strapi · Next.js", image: "/projects/bruised.jpg",
    links: [["App Store", "https://apps.apple.com/in/app/bruised-passports/id1544040695"], ["Google Play", "https://play.google.com/store/apps/details?id=com.bruisedpassports"], ["Website", "https://www.bruisedpassports.com/"]] },
  { name: "Almaari", did: "AI wardrobe and stylist app, with an Android demo you can install.", stack: "Flutter · React · TypeScript · Capacitor", image: "/projects/almaari.jpg",
    links: [["Download APK", "https://github.com/atharvbajpai07/portfolio/releases/download/almaari-demo/almaari-927f6e5.apk"], ["AI prototype code", "https://github.com/atharvbajpai07/ClothingAIApp"]] },
  { name: "Born to Create", did: "Influencer platform with creator dashboards and campaign UIs.", stack: "Next.js · Django", image: "/projects/borntocreate.jpg", links: [["Live site", "https://borntocreate.bigbang.social/"]] },
  { name: "Collective Creative Labs", did: "Built about 60% of the site with an external team.", stack: "Next.js · React · headless CMS", image: "/projects/creativelabs.jpg", links: [["Live site", "https://www.collectivecreativelabs.in/"]] },
  { name: "Collective Artists Network", did: "30+ pages of the company website.", stack: "WordPress", image: "/projects/collective.jpg", links: [["Live site", "https://collectiveartists.com/"]] },
  { name: "Gruhas Collective Fund", did: "Venture fund website, built from scratch.", stack: "Webflow", image: "/projects/gruhas.jpg", links: [["Live site", "https://www.gruhascollectivefund.com/"]] },
  { name: "GOIT360", did: "Agency website and on-page SEO (freelance).", stack: "React · SEO", image: "/projects/goit360.jpg", links: [["Live site", "https://goit360.in/"]] },
  { name: "Dr. Aryushi Bhardwaj", did: "A physician's practice website (freelance).", stack: "React · TypeScript", image: "/projects/aryushi.jpg", links: [["Live site", "https://aryushi-portfolio.vercel.app/"]] },
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const aliases: Record<string, RegExp> = {
  React: /\bReact(?! Native| Testing| Query)/,
  Java: /\bJava\b(?!Script)/,
  "REST APIs": /\bREST\b/,
};

/** Whole-word match, so "Java" does not light up for "JavaScript". */
export const uses = (text: string, skill: string) =>
  (aliases[skill] ?? new RegExp(`(^|[^A-Za-z])${escape(skill)}($|[^A-Za-z])`, "i")).test(text);

export const roleUses = (role: Role, skill: string) => role.bullets.some((b) => uses(b, skill));

export const mappedSkills = skillGroups.flatMap(([, list]) => list).filter((s) => roles.some((r) => roleUses(r, s)));
