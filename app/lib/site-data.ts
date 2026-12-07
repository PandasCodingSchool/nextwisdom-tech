/* Site content. Copy follows the Claude Design v3 "Signal" pages. */

export const company = {
  name: "Nextwisdom Tech",
  tagline: "Smart Solutions, Smarter Tomorrow",
  phone: "+91-8630211986",
  phoneHref: "tel:+918630211986",
  emails: ["info@nextwisdomtech.com", "support@nextwisdomtech.com"],
  url: "https://nextwisdomtech.com",
  hours: "Monday to Friday, 9 AM to 6 PM IST",
  office: {
    city: "Bangalore",
    line1: "Brook Field, Bangalore",
    line2: "Karnataka 560048",
    map: "https://maps.google.com/?q=Brookefield+Bangalore+560048",
  },
};

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

/** Social profiles. Empty for now: the "Follow us" blocks stay hidden until a profile is added here. */
export const socialLinks: { name: string; href: string }[] = [];

/** Brand colours used for small square markers next to technology names. null = theme ink colour. */
export const techColors: Record<string, string | null> = {
  React: "#61dafb",
  "Next.js": null,
  TypeScript: "#3178c6",
  "Tailwind CSS": "#38bdf8",
  "Vue.js": "#42b883",
  Flutter: "#54c5f8",
  "React Native": "#61dafb",
  "Node.js": "#5fa04e",
  Python: "#3776ab",
  Django: "#44b78b",
  FastAPI: "#009688",
  GraphQL: "#e10098",
  PostgreSQL: "#4169e1",
  MongoDB: "#47a248",
  MySQL: "#4479a1",
  Redis: "#dc382d",
  Supabase: "#3ecf8e",
  Firebase: "#ffca28",
  AWS: "#ff9900",
  Docker: "#2496ed",
  Kubernetes: "#326ce5",
  "GitHub Actions": "#2088ff",
  Vercel: null,
  Nginx: "#009639",
  TensorFlow: "#ff6f00",
  "TensorFlow Lite": "#ff6f00",
  PyTorch: "#ee4c2c",
  OpenAI: "#10a37f",
  "Hugging Face": "#ffd21e",
  "scikit-learn": "#f7931e",
  LangChain: null,
  MQTT: "#660066",
  WebRTC: "#333333",
  Mapbox: "#4264fb",
  Stripe: "#635bff",
};
export const techColor = (name: string) => techColors[name] ?? "var(--ink)";

/** Simple Icons slugs (carried over from the original site's logo links). */
export const techIconSlug: Record<string, string> = {
  React: "react",
  "Next.js": "nextdotjs",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwindcss",
  "Vue.js": "vuedotjs",
  Flutter: "flutter",
  "React Native": "react",
  "Node.js": "nodedotjs",
  Python: "python",
  Django: "django",
  FastAPI: "fastapi",
  GraphQL: "graphql",
  PostgreSQL: "postgresql",
  MongoDB: "mongodb",
  MySQL: "mysql",
  Redis: "redis",
  Supabase: "supabase",
  Firebase: "firebase",
  AWS: "amazonaws",
  Docker: "docker",
  Kubernetes: "kubernetes",
  "GitHub Actions": "githubactions",
  Vercel: "vercel",
  Nginx: "nginx",
  TensorFlow: "tensorflow",
  "TensorFlow Lite": "tensorflow",
  PyTorch: "pytorch",
  OpenAI: "openai",
  "Hugging Face": "huggingface",
  "scikit-learn": "scikitlearn",
  LangChain: "langchain",
  MQTT: "mqtt",
  WebRTC: "webrtc",
  Mapbox: "mapbox",
  Stripe: "stripe",
};

/** Logos that are black/very dark in their brand colour: drawn in the theme's ink colour instead. */
const monoLogos = new Set(["Next.js", "Vercel", "OpenAI", "LangChain", "Django", "MQTT", "WebRTC"]);

/** Logo URL(s) for a technology: one colour, or separate light/dark-theme versions for monochrome marks. */
export function techLogo(name: string): { light: string; dark: string } | null {
  const slug = techIconSlug[name];
  if (!slug) return null;
  const base = `https://cdn.simpleicons.org/${slug}`;
  if (monoLogos.has(name)) return { light: `${base}/0c1a24`, dark: `${base}/eef3f5` };
  const color = (techColors[name] ?? "").replace("#", "");
  const url = color ? `${base}/${color}` : base;
  return { light: url, dark: url };
}

/* ---------- Home ---------- */

export const heroStats = [
  { value: "10+", label: "Projects delivered", bg: "var(--cyan-t)", c: "var(--cyan)" },
  { value: "2+", label: "Years building", bg: "var(--violet-t)", c: "var(--violet)" },
  { value: "2", label: "In-house products", bg: "var(--sand-t)", c: "var(--ink)" },
  { value: "4+", label: "Industries served", bg: "var(--panel-2)", c: "var(--ink)" },
];

export const marqueeStack = [
  "React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Python", "Django", "FastAPI", "PostgreSQL", "MongoDB",
  "Redis", "Supabase", "AWS", "Docker", "Kubernetes", "Vercel", "TensorFlow", "PyTorch", "OpenAI", "LangChain",
];

export const buildLog = [
  { k: "✓", t: "build · next 16 · 41s", c: "#4ade80" },
  { k: "✓", t: "tests · 312 passed", c: "#4ade80" },
  { k: "↑", t: "deploy · ap-south-1", c: "#22d3ee" },
  { k: "●", t: "socialImpact: true", c: "#a78bfa" },
  { k: "✓", t: "lighthouse · 98", c: "#4ade80" },
  { k: "↑", t: "cdn · cache warmed", c: "#22d3ee" },
];

export const whySets = [
  {
    label: "Our values",
    items: [
      { title: "Trustworthy", desc: "Clear estimates, honest progress updates, and promises we keep." },
      { title: "Faithful", desc: "We stay with a product after launch and see it through, long after the first release." },
      { title: "Community-Focused", desc: "Every project gets one extra question: who else could this help?" },
    ],
  },
  {
    label: "Our capabilities",
    items: [
      { title: "Fast Development", desc: "A working prototype early, then short sprints with a demo at the end of each one." },
      { title: "Secure Solutions", desc: "Encryption at rest and in transit, access controls and compliance checks from day one." },
      { title: "Expert Team", desc: "Engineers with hands-on experience across modern web, mobile, cloud and AI stacks." },
    ],
  },
];

export type Testimonial = { text: string; name: string; role: string; initials: string; bg: string; c: string };

/** Real client testimonials. Empty for now: the home-page section stays hidden until entries are added. */
export const testimonials: Testimonial[] = [];

/* ---------- Services ---------- */

export const services = [
  {
    id: "web",
    name: "Web Development",
    short: "Fast, accessible web apps and sites in React, Next.js and Node.js, built to rank well and stay easy to maintain.",
    desc: "Fast, accessible web apps and sites built with React, Next.js and Node.js, designed to rank well and stay easy to maintain.",
    bullets: ["Responsive Design", "SEO Optimization", "Fast Performance", "Modern UI/UX"],
    stack: "React · Next.js · Node.js · PostgreSQL",
  },
  {
    id: "mobile",
    name: "Mobile App Development",
    short: "iOS and Android apps, cross-platform or fully native, taken all the way through app store release.",
    desc: "Native and cross-platform apps for iOS and Android, taken all the way through app store release.",
    bullets: ["Cross-Platform", "Native Performance", "App Store Deployment", "Push Notifications"],
    stack: "React Native · Flutter · Firebase",
  },
  {
    id: "cloud",
    name: "Cloud Solutions",
    short: "AWS and Azure infrastructure that scales with your traffic, backs itself up and is monitored around the clock.",
    desc: "Scalable AWS and Azure infrastructure that grows with your traffic, backs itself up and is monitored around the clock.",
    bullets: ["AWS/Azure Integration", "Auto Scaling", "Data Backup", "24/7 Monitoring"],
    stack: "AWS · Docker · Kubernetes · GitHub Actions",
  },
  {
    id: "ai",
    name: "AI & Machine Learning",
    short: "Analytics, prediction, language and vision models put to work on your own data.",
    desc: "Analytics, prediction, language and vision models applied to your own data, with clear explanations of how they behave.",
    bullets: ["Data Analytics", "Predictive Models", "Natural Language Processing", "Computer Vision"],
    stack: "Python · TensorFlow · PyTorch · LangChain",
  },
  {
    id: "commerce",
    name: "E-commerce Solutions",
    short: "Online stores with payments, inventory and order tracking connected end to end.",
    desc: "Complete online stores with payments, inventory and order tracking connected end to end.",
    bullets: ["Payment Gateway", "Inventory Management", "Order Tracking", "Customer Analytics"],
    stack: "Next.js · Stripe · PostgreSQL · Redis",
  },
  {
    id: "transform",
    name: "Digital Transformation",
    short: "Move off legacy systems and paper processes with a clear plan and automation your team will actually use.",
    desc: "Move off legacy systems and paper processes with a clear plan, careful migration and automation your team will actually use.",
    bullets: ["Process Automation", "Legacy System Migration", "Digital Strategy", "Change Management"],
    stack: "Node.js · Python · Supabase · Vercel",
  },
];

export const processSteps = [
  { title: "Discovery", desc: "Understanding your business needs, goals, and technical requirements.", c: "#22d3ee" },
  { title: "Planning", desc: "A detailed roadmap with milestones, timeline and the team assigned to it.", c: "#a78bfa" },
  { title: "Development", desc: "Agile sprints with a working demo and your feedback at the end of each one.", c: "#4ade80" },
  { title: "Delivery", desc: "Thorough testing, deployment, and ongoing support once you are live.", c: "#fbbf24" },
];

export const techCategories = [
  { label: "Frontend & mobile", techs: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Flutter", "React Native"] },
  { label: "Backend", techs: ["Node.js", "Python", "Django", "FastAPI", "GraphQL"] },
  { label: "Database", techs: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Supabase", "Firebase"] },
  { label: "Cloud & DevOps", techs: ["AWS", "Docker", "Kubernetes", "GitHub Actions", "Vercel", "Nginx"] },
  { label: "AI & ML", techs: ["TensorFlow", "PyTorch", "OpenAI", "Hugging Face", "scikit-learn", "LangChain"] },
];

/* ---------- About ---------- */

export const aboutStats = [
  { value: "10+", label: "Projects delivered", bg: "var(--cyan-t)", c: "var(--cyan)" },
  { value: "2+", label: "Years building", bg: "var(--violet-t)", c: "var(--violet)" },
  { value: "2", label: "In-house products", bg: "var(--sand-t)", c: "var(--ink)" },
  { value: "4+", label: "Industries served", bg: "var(--panel-2)", c: "var(--ink)" },
];

export const founder = {
  name: "Pankaj Pandey",
  role: "Founder & Chief Architect",
  initials: "PP",
  photo: "/team/pankaj-pandey.webp",
  tags: ["Software Architecture", "AI Integration", "Tech for Good"],
};

/** Cycles cyan → violet → sand for numbered tiles. */
export const tint = (i: number) =>
  [
    { bg: "var(--cyan-t)", c: "var(--cyan)" },
    { bg: "var(--violet-t)", c: "var(--violet)" },
    { bg: "var(--sand-t)", c: "var(--ink)" },
  ][i % 3];

export const goals = [
  { title: "Develop Impactful Technology", desc: "Build open-source or affordable software platforms that solve critical problems in underserved areas, such as education access, health services and job opportunities." },
  { title: "Empower Through Education", desc: "Provide mentorship, training, and learning opportunities for students, especially in rural and marginalized communities." },
  { title: "Foster Inclusive Innovation", desc: "Collaborate with NGOs, local governments, and grassroots innovators to co-create tech that reflects real needs." },
  { title: "Promote Ethical AI & Digital Access", desc: "Create transparent, fair, and inclusive AI solutions while advocating for broader access to digital tools and internet connectivity." },
  { title: "Sustain and Scale Social Impact", desc: "Build a self-sustaining ecosystem that grows through partnerships, funding, and community engagement, maximizing long-term impact across all our initiatives." },
];

export const coreValues = [
  { title: "Innovation", desc: "We keep testing new tools and methods, and adopt the ones that make delivery faster and better." },
  { title: "Excellence", desc: "Careful execution in every sprint, with strict standards for architecture and code quality." },
  { title: "Collaboration", desc: "We work as an extension of your team, with direct access to the engineers doing the work." },
];

export const teams = [
  { tag: "Visionary Leaders", title: "Leadership Team", desc: "Sets direction, shapes partnerships and keeps every project tied to our mission.", slot: "leadership team photo", c: "var(--cyan)" },
  { tag: "Technical Experts", title: "Development Team", desc: "Engineers who design, build, test and ship robust, scalable products.", slot: "development team photo", c: "var(--violet)" },
  { tag: "Client Champions", title: "Support Team", desc: "Keeps launched products healthy and makes sure clients always know what is happening.", slot: "support team photo", c: "var(--ink)" },
];

/* ---------- Projects ---------- */

export type ProjectStatus = "Live" | "Beta" | "In Development";
export type ProjectKind = "Client project" | "In-house product";

/** Optional long-form case study. None of the current projects has one yet; the detail page falls back to an overview. */
export type CaseStudy = {
  partner: string;
  platform: string;
  challengeTitle: string;
  challenge: [string, string];
  features: { title: string; desc: string; slot: string }[];
  result: { value: string; label: string; title: string };
  quote: { text: string; name: string; role: string; initials: string };
  stackRoles: Record<string, string>;
  shot: string;
  mobileShot: string;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  kind: ProjectKind;
  status: ProjectStatus;
  /** Client name and role, for client projects. */
  client?: string;
  tagline: string;
  desc: string;
  /** Extra paragraph shown on the project page. */
  more?: string;
  /** Technologies used. Empty hides the stack section. */
  stack: string[];
  frame: "browser" | "phone";
  host?: string;
  /** Screenshot in /public, shown inside the device frame. Without one, a placeholder is shown. */
  image?: string;
  liveUrl: string;
  githubUrl?: string;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "shree-balaji",
    name: "Shree Balaji Enterprise Services",
    category: "Construction",
    kind: "Client project",
    status: "Live",
    client: "Shree Balaji Enterprise Services Pvt. Ltd.",
    tagline: "Civil, building and railway construction, presented with confidence",
    desc: "Shree Balaji Enterprise Services Pvt. Ltd. is a trusted name in the construction industry, offering end-to-end solutions in civil engineering, building construction and railway infrastructure.",
    more: "Its experienced team ensures every project meets the highest standards of quality and safety. We built the company website to present that work, from TRD work to railway electrification, to the clients and partners who need to find it.",
    stack: [],
    frame: "browser",
    host: "sbespvtltd.com",
    image: "/projects/shree-balaji.webp",
    liveUrl: "https://sbespvtltd.com/",
  },
  {
    slug: "moonlight-tailors",
    name: "Moonlight Tailors",
    category: "Fashion & Retail",
    kind: "Client project",
    status: "Live",
    client: "Mohd Saleem Khan, Founder",
    tagline: "A tailoring house trusted since 1972, now online",
    desc: "Moonlight Tailors began its journey in 1972, founded by Mohd Saleem Khan at Pannilal Chowk, in the heart of Satna, Madhya Pradesh.",
    more: "We built the Moonlight Tailors website so five decades of craftsmanship can be found, and trusted, by a new generation of customers.",
    stack: [],
    frame: "browser",
    host: "moonlighttailors.com",
    image: "/projects/moonlight-tailors.webp",
    liveUrl: "https://www.moonlighttailors.com/",
  },
  {
    slug: "vivaanya-physio",
    name: "Vivaanya Physiotherapy & Rehab",
    category: "Healthcare",
    kind: "Client project",
    status: "Live",
    client: "Dr. Gauraang Singh (PT), Physiotherapist",
    tagline: "Physiotherapy that looks beyond the pain",
    desc: "At Vivaanya Physiotherapy & Rehab, the goal is not simply to reduce pain. The clinic focuses on understanding the factors affecting movement and function, and helping patients return to the activities that matter to them.",
    more: "Treatment is personalised according to each patient's condition, lifestyle and rehabilitation goals, and the website we built for the clinic is designed to explain that approach clearly.",
    stack: [],
    frame: "browser",
    host: "vivaanyaphysio.com",
    image: "/projects/vivaanya-physio.webp",
    liveUrl: "https://vivaanyaphysio.com",
  },
  {
    slug: "moodfood",
    name: "MoodFood",
    category: "Food & Lifestyle",
    kind: "In-house product",
    status: "Live",
    tagline: "Food picked for how you feel right now",
    desc: "Most recommendations look backwards: you liked biryani once, so here’s more biryani. But what you want depends on right now. A long day calls for something warm and easy. Good news calls for something loud. A storm calls for whatever reaches you hot.",
    more: "So we built a 20-second mood check-in, taught it to read the weather and the clock, and connected it to Swiggy so the answer is one tap away.",
    stack: [],
    frame: "phone",
    host: "moodfood.fun",
    liveUrl: "https://www.moodfood.fun/",
  },
  {
    slug: "panda-coding-school",
    name: "Panda Coding School",
    category: "Education",
    kind: "In-house product",
    status: "Live",
    tagline: "For people who build real systems",
    desc: "Panda Coding School is built for developers, founders, indie hackers and AI engineers who build real systems. It is not another traditional tutorial site.",
    more: "You'll find AI tool reviews, build-in-public engineering stories, deep technical breakdowns and free resources, all focused on production-grade systems. Real code, real trade-offs, and the lessons that only show up when you actually ship.",
    stack: [],
    frame: "browser",
    host: "pandascodingschool.com",
    image: "/projects/panda-coding-school.webp",
    liveUrl: "https://www.pandascodingschool.com/",
  },
];

export const projectCategories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
export const projectKinds = ["All types", "Client project", "In-house product"] as const;

export const categoryColor: Record<string, string> = {
  Construction: "var(--cyan)",
  "Fashion & Retail": "var(--warn)",
  Healthcare: "var(--violet)",
  "Food & Lifestyle": "var(--success)",
  Education: "var(--cyan)",
};
export const categoryTint: Record<string, string> = {
  Construction: "var(--cyan-t)",
  "Fashion & Retail": "var(--warn-t)",
  Healthcare: "var(--violet-t)",
  "Food & Lifestyle": "var(--success-t)",
  Education: "var(--cyan-t)",
};

/** Dot colour on the dark status badge over project covers. */
export const statusDot: Record<ProjectStatus, string> = { Live: "#4ade80", Beta: "#fbbf24", "In Development": "#a78bfa" };
/** Theme-aware colours for status badges on light surfaces. */
export const statusTone: Record<ProjectStatus, { bg: string; c: string }> = {
  Live: { bg: "var(--success-t)", c: "var(--success)" },
  Beta: { bg: "var(--warn-t)", c: "var(--warn)" },
  "In Development": { bg: "var(--violet-t)", c: "var(--violet)" },
};

export const projectCovers = ["linear-gradient(160deg,#0f3a44,#0b1a22 70%)", "linear-gradient(160deg,#2a1f4d,#120e22 70%)"];

/** Generic role labels for a project's stack when no case study overrides them. */
export const stackRole: Record<string, string> = {
  "Next.js": "Web app",
  React: "Web app",
  "Vue.js": "Web app",
  "React Native": "Mobile app",
  "Node.js": "API",
  FastAPI: "API",
  Django: "API",
  Python: "Backend",
  PostgreSQL: "Data",
  MongoDB: "Data",
  Redis: "Cache",
  Supabase: "Backend & data",
  Firebase: "Backend & data",
  TensorFlow: "Machine learning",
  "TensorFlow Lite": "On-device ML",
  MQTT: "IoT messaging",
  WebRTC: "Video calls",
  Mapbox: "Maps",
  TypeScript: "Language",
  Stripe: "Payments",
};

/* ---------- Contact ---------- */

export const nextSteps = [
  { title: "We read it", desc: "An engineer reviews your message and replies with any questions.", c: "#22d3ee" },
  { title: "We talk", desc: "A free consultation call to understand goals, users and constraints.", c: "#a78bfa" },
  { title: "You get a plan", desc: "A written proposal with scope, timeline and cost.", c: "#4ade80" },
];

export const businessHours = [
  { k: "Monday – Friday", v: "9:00 AM – 6:00 PM" },
  { k: "Saturday – Sunday", v: "Closed" },
];

export const projectNeeds = ["Web app", "Mobile app", "Cloud", "AI / ML", "E-commerce", "Not sure yet"];

export const faqs = [
  { q: "How long does a typical project take?", a: "It depends on complexity and scope. A simple website might take 2–4 weeks, while a complex web application could take 3–6 months. You get a detailed timeline during the planning phase." },
  { q: "Do you provide ongoing support?", a: "Yes. We offer maintenance and support packages that cover bug fixes, security updates and active technical support, so your application keeps performing after launch." },
  { q: "What technologies do you specialize in?", a: "We work with modern technologies including React, Next.js, Node.js, Python and AWS. We choose the stack based on your specific requirements, not on habit." },
  { q: "How do you handle project communication?", a: "Scheduled meetings, weekly progress reports and a dedicated project channel. You always know where the project stands against its milestones." },
];
