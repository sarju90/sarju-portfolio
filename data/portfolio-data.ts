// Data for Sarju Dharsandiya Portfolio
import { Skill, Project, Experience } from "@/types";

export const personalInfo = {
  name: "Sarju Dharsandiya",
  title: "AI-Powered Software Development Engineer 2",
  tagline: "I build AI products people can trust, from agent to interface.",
  email: "sarju.dharsandiya13@gmail.com",
  phone: "+91 9016161800",
  location: "Rajkot, Gujarat, India",
  github: "https://github.com/sarju90",
  linkedin: "https://linkedin.com/in/sarju-dharsandiya",
  whatsapp: "https://wa.me/919016161800",
  cv: "/Sarju_Dharsandiya_CV.pdf",
  experience: "4+ years",
  education: "B.Tech in Information & Technology",
  bio: `I'm Sarju, an AI-powered software development engineer (SDE 2) who builds full-stack products end to end: the agents, the services behind them, and the web and mobile apps people actually touch.

I started as an intern in 2023 and now lead a team of 4 to 5 engineers across React, Next.js, React Native and Python. I work directly with clients: I listen for the problem behind the request, agree on what matters most, and turn it into a plan the team can ship.

I think about the product before the code: who it helps, what it changes for them, and what we can leave out. Then I care about the parts that make it dependable, from access control and tests to honest error states.`,
};

export const skills: Skill[] = [
  { name: "Multi-Agent Systems", category: "AI Engineering" },
  { name: "LangGraph", category: "AI Engineering" },
  { name: "MCP", category: "AI Engineering" },
  { name: "RAG", category: "AI Engineering" },
  { name: "Vector Search", category: "AI Engineering" },
  { name: "Tool Calling", category: "AI Engineering" },
  { name: "Context Engineering", category: "AI Engineering" },
  { name: "LLM Evaluation", category: "AI Engineering" },
  { name: "AI Guardrails", category: "AI Engineering" },
  { name: "Human-in-the-Loop AI", category: "AI Engineering" },
  { name: "Voice AI", category: "AI Engineering" },
  { name: "Multimodal AI", category: "AI Engineering" },
  { name: "Agentic Coding", category: "AI Engineering" },
  { name: "Team Leadership", category: "Leadership and Product" },
  { name: "Client Communication", category: "Leadership and Product" },
  { name: "Product Thinking", category: "Leadership and Product" },
  { name: "Requirements to Roadmap", category: "Leadership and Product" },
  { name: "Technical Planning", category: "Leadership and Product" },
  { name: "Code Review", category: "Leadership and Product" },
  { name: "Mentoring", category: "Leadership and Product" },
  { name: "React.js", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Material UI", category: "Frontend" },
  { name: "Redux Toolkit", category: "Frontend" },
  { name: "TanStack Query", category: "Frontend" },
  { name: "React Native", category: "Mobile" },
  { name: "iOS", category: "Mobile" },
  { name: "Android", category: "Mobile" },
  { name: "Offline-First Apps", category: "Mobile" },
  { name: "Python", category: "Backend" },
  { name: "Django", category: "Backend" },
  { name: "FastAPI", category: "Backend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "WebSockets", category: "Backend" },
  { name: "PostgreSQL", category: "Data" },
  { name: "MongoDB", category: "Data" },
  { name: "MySQL", category: "Data" },
  { name: "Redis", category: "Data" },
  { name: "Cypress", category: "Quality and Delivery" },
  { name: "Jest", category: "Quality and Delivery" },
  { name: "CI/CD", category: "Quality and Delivery" },
  { name: "AI Monitoring", category: "Quality and Delivery" },
  { name: "Docker", category: "Quality and Delivery" },
  { name: "Git", category: "Quality and Delivery" },
  { name: "Payload Encryption", category: "Quality and Delivery" },
  { name: "OAuth and PKCE", category: "Quality and Delivery" },
  { name: "Security Audits", category: "Quality and Delivery" },
];

// Client work is described by what it does. Never name the client, here or in comments.
export const projects: Project[] = [
  {
    title: "Multi-Agent AI Platform for the Music Industry",
    description:
      "One workspace for running a music business, with an AI assistant that takes action across tours, royalties, travel and merchandise.",
    techStack: [
      "React Native",
      "Next.js",
      "Python",
      "Django",
      "LangGraph",
      "MCP",
      "PostgreSQL",
      "WebSockets",
      "TypeScript",
    ],
    category: "AI Agents",
    longDescription:
      "A large operations platform for labels, managers and artists, on web, desktop, iOS and Android. At its centre is a conversational assistant: it works out what the user wants, checks what they are allowed to do, plans the steps and hands the job to a specialist agent. Answers stream back as interactive cards, so people can review and approve work without leaving the chat. I work across the stack, from the native mobile app and web interface to the Python services behind the agents.",
    features: [
      {
        icon: "bot",
        title: "Nine AI specialists",
        text: "One assistant hands each job to the right agent through a LangGraph pipeline.",
      },
      {
        icon: "plug",
        title: "Connected to daily tools",
        text: "Gmail, Slack, Notion and Google apps, plus Claude and GPT through MCP.",
      },
      {
        icon: "search",
        title: "Answers from company knowledge",
        text: "Retrieval (RAG) with vector search finds the facts first.",
      },
      {
        icon: "check",
        title: "People stay in control",
        text: "Results arrive as interactive cards, and sensitive steps wait for a yes.",
      },
      {
        icon: "shield",
        title: "Access by role",
        text: "The AI can only read or change what each person is allowed to.",
      },
      {
        icon: "phone",
        title: "Native mobile app",
        text: "iOS and Android, with real-time chat, voice notes and passkey sign-in.",
      },
      {
        icon: "shirt",
        title: "Merchandise from a prompt",
        text: "From an idea in chat to a print-ready product.",
      },
      {
        icon: "lock",
        title: "Encrypted end to end",
        text: "Payload encryption shared by all the Python services.",
      },
    ],
    numbers: [
      { value: "9", label: "specialist AI agents behind one assistant" },
      { value: "2,000+", label: "actions the agents can take" },
      {
        value: "6",
        label: "outside apps supported, including Gmail, Slack and Notion",
      },
    ],
    isNDA: true,
  },
  {
    title: "AI Farming Assistant",
    description:
      "Plans a small farmer's whole season on their own land, then changes the plan when the weather does. Works by voice in three languages.",
    techStack: [
      "React Native",
      "Next.js",
      "FastAPI",
      "Python",
      "PostGIS",
      "Claude API",
      "OpenAI API",
      "Gemini API",
    ],
    category: "AI and Agriculture",
    longDescription:
      "A field app for farmers with a basic phone and little time to read, built with a team. They mark their land, choose a crop and get one clear job for today, with the reason behind it. Ask a question by voice and the answer is read aloud in English, Hindi or Gujarati. The key design decision is about trust: AI explains and understands, but every dose, limit and price comes from an approved rule with its source, never from the model.",
    features: [
      {
        icon: "mic",
        title: "Ask by voice",
        text: "Farmers speak a question and hear the answer in English, Hindi or Gujarati.",
      },
      {
        icon: "leaf",
        title: "Leaf photo checks",
        text: "AI looks at every image twice.",
      },
      {
        icon: "cloud",
        title: "Plans that follow the weather",
        text: "The season adapts to rain, heat and wind forecasts.",
      },
      {
        icon: "map",
        title: "Fields in 3D",
        text: "One tap finds the field's edges, then the farm appears in 3D.",
      },
      {
        icon: "satellite",
        title: "Satellite tracking",
        text: "Shows how green each plot is over time.",
      },
      {
        icon: "chart",
        title: "Live market prices",
        text: "With profit and loss estimates.",
      },
      {
        icon: "shield",
        title: "No invented numbers",
        text: "A rules engine, not the AI, sets every dose and limit.",
      },
    ],
    numbers: [
      { value: "3", label: "spoken languages: English, Hindi, Gujarati" },
      { value: "3", label: "AI providers: Claude, OpenAI, Gemini" },
      { value: "2", label: "AI checks on every leaf photo" },
    ],
    isNDA: false,
  },
  {
    title: "AI-Driven Resource Management Platform",
    description:
      "Forecasts resource demand and recommends who should work on what, so teams can plan ahead instead of reacting.",
    techStack: [
      "React",
      "TypeScript",
      "Redux",
      "TanStack Query",
      "Ant Design",
      "Styled Components",
      "Cypress",
    ],
    category: "AI and Resource Planning",
    longDescription:
      "An AI-driven platform that helps businesses decide how to staff their projects. It predicts future resource demand, suggests smart team assignments, and puts capacity, budgets and timelines in one place. The interface turns those predictions into something a manager can act on: interactive Gantt charts, live dashboards and clear workload views.",
    features: [
      {
        icon: "chart",
        title: "Sees demand coming",
        text: "Predictive forecasting shows which people and skills will be needed next.",
      },
      {
        icon: "users",
        title: "Smart team assignments",
        text: "Balances workload and capacity.",
      },
      {
        icon: "calendar",
        title: "Interactive Gantt charts",
        text: "With task dependencies.",
      },
      {
        icon: "gauge",
        title: "Real-time dashboards",
        text: "Utilization, budget and time in one place.",
      },
      {
        icon: "repeat",
        title: "Repeatable workflows",
        text: "Templates and automation do the routine work.",
      },
      {
        icon: "plug",
        title: "Works with other tools",
        text: "Integrates with QuickBooks and Asana.",
      },
      {
        icon: "check",
        title: "Tested end to end",
        text: "Key user journeys covered with Cypress.",
      },
    ],
    numbers: [
      { value: "2", label: "business tools connected" },
      { value: "1", label: "view of people, budget, time" },
    ],
    isNDA: true,
  },
  {
    title: "AI Resume Analyzer and Builder",
    description:
      "Scores a resume the way hiring software reads it, then uses AI to explain exactly what to improve.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini API",
      "Capacitor",
    ],
    category: "AI and Careers",
    longDescription:
      "A full-stack product I built on my own for job seekers. Upload a PDF or Word resume and the AI returns a compatibility score with specific, prioritized improvements. From there, users edit in a resume builder, choose a template and export the result. It includes accounts, payments and mobile builds from the same codebase.",
    features: [
      {
        icon: "gauge",
        title: "Scores like hiring software",
        text: "AI rates a resume against applicant tracking system criteria.",
      },
      {
        icon: "sparkles",
        title: "Specific suggestions",
        text: "Exact improvements, not generic tips.",
      },
      {
        icon: "file",
        title: "Reads PDF and Word",
        text: "Pulls the text out automatically.",
      },
      {
        icon: "layout",
        title: "Resume builder",
        text: "Pick a template, edit and export to PDF.",
      },
      { icon: "user", title: "Easy sign-in", text: "With email or Google." },
      {
        icon: "card",
        title: "Online payments",
        text: "Built into the product.",
      },
      {
        icon: "phone",
        title: "iOS and Android",
        text: "Mobile builds through Capacitor.",
      },
    ],
    numbers: [
      { value: "8", label: "resume templates" },
      { value: "3", label: "platforms: web, iOS, Android" },
      { value: "1", label: "developer, from idea to payments" },
    ],
    isNDA: false,
  },
  {
    title: "Asset & Work Order Management Platform",
    description:
      "One system for assets, parts, people and work orders across many locations, with access controlled by role.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Firebase",
      "ApexCharts",
      "Semantic UI",
      "Context API",
    ],
    category: "SaaS Platform",
    longDescription:
      "A multi-location SaaS platform that replaces scattered tracking with one source of truth for operations teams. Managers assign work, follow team performance and control inventory for each location, while a detailed permission system makes sure every person sees only what their role allows.",
    features: [
      {
        icon: "shield",
        title: "Everyone sees only their part",
        text: "Roles and permissions control access across the whole interface.",
      },
      {
        icon: "bell",
        title: "Real-time alerts",
        text: "Push notifications through Firebase.",
      },
      {
        icon: "map",
        title: "Tracked by location",
        text: "Assets, parts and people at every site.",
      },
      {
        icon: "chart",
        title: "Clear analytics",
        text: "Team performance and inventory charts, built with ApexCharts.",
      },
      {
        icon: "layout",
        title: "Drag-and-drop planning",
        text: "Work orders move across a planning board, backed by 9 API services.",
      },
      {
        icon: "layers",
        title: "One shared state",
        text: "Kept predictable with the Context API.",
      },
    ],
    numbers: [
      { value: "15+", label: "modules, from work orders to inventory" },
      { value: "9", label: "API services behind it" },
      { value: "1", label: "system for every location" },
    ],
    isNDA: true,
  },
  {
    title: "B2B & B2C E-commerce Platform",
    description:
      "One storefront serving trade and retail customers, each with their own pricing and always-current stock.",
    techStack: ["React.js", "Node.js", "REST API"],
    category: "E-commerce",
    longDescription:
      "A full-stack commerce platform that serves business and retail buyers from a single codebase. Prices change with the customer's role, stock and pricing stay in step with third-party systems through scheduled jobs, and regional customization and local payment gateways make checkout feel native to each market.",
    features: [
      {
        icon: "tag",
        title: "The right price for each buyer",
        text: "Trade and retail customers see their own pricing in the same store.",
      },
      {
        icon: "repeat",
        title: "Stock always in sync",
        text: "Stock and prices update from third-party APIs.",
      },
      {
        icon: "clock",
        title: "Runs on schedule",
        text: "Background jobs keep the data current.",
      },
      {
        icon: "card",
        title: "Local payments",
        text: "Several local gateways at checkout.",
      },
      {
        icon: "file",
        title: "Ready-made reports",
        text: "Custom Excel reports and order summaries.",
      },
    ],
    numbers: [
      { value: "2", label: "customer types, trade and retail" },
      { value: "1", label: "codebase serving both" },
    ],
    isNDA: true,
  },
  {
    title: "Luxury Resort Booking System",
    description:
      "Real-time booking for marinas, boats, rooms and event spaces, with payment and approvals built in.",
    techStack: ["React.js", "Node.js", "PayFast"],
    category: "Hospitality",
    longDescription:
      "A booking platform that brings four very different kinds of reservation into one simple flow. Guests check live availability on a calendar and pay securely online, while staff manage facilities, approvals and bookings from a dedicated admin panel.",
    features: [
      {
        icon: "calendar",
        title: "Book from a live calendar",
        text: "Guests see real-time availability before they choose.",
      },
      {
        icon: "layout",
        title: "Two panels",
        text: "One for guests, one for staff.",
      },
      {
        icon: "card",
        title: "Secure payments",
        text: "Paid online through PayFast.",
      },
      {
        icon: "check",
        title: "Approval workflow",
        text: "The right role signs off each booking.",
      },
      {
        icon: "bell",
        title: "Live status",
        text: "Updates for every facility.",
      },
    ],
    numbers: [
      {
        value: "4",
        label: "kinds of reservation: marinas, boats, rooms and events",
      },
      { value: "2", label: "panels, for guests and staff" },
      { value: "1", label: "booking flow for all of them" },
    ],
    isNDA: true,
  },
  {
    title: "Shofy",
    description:
      "A full-stack commerce product: customer storefront, admin dashboard, payments and order tracking.",
    techStack: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Stripe",
      "Redux Toolkit",
      "Cloudinary",
    ],
    image: "/work/shofy.jpg",
    category: "E-commerce",
    longDescription:
      "A complete commerce product built end to end, from the database to the checkout button. Shoppers get a fast storefront with secure payments and order tracking. Merchants get an admin dashboard to run products, inventory and orders without touching code.",
    features: [
      {
        icon: "layout",
        title: "Store and admin panel",
        text: "A full-stack shop with a dedicated space for the people running it.",
      },
      { icon: "card", title: "Secure payments", text: "Handled by Stripe." },
      {
        icon: "truck",
        title: "Order tracking",
        text: "With full history for customers.",
      },
      {
        icon: "box",
        title: "Products and inventory",
        text: "Merchants manage the catalog and stock in one place.",
      },
      {
        icon: "image",
        title: "Fast images",
        text: "Optimized and delivered through Cloudinary.",
      },
      {
        icon: "layers",
        title: "Global state",
        text: "Managed with Redux Toolkit.",
      },
    ],
    isNDA: false,
  },
  {
    title: "EventHive",
    description:
      "Create, discover and sell tickets to events, with authentication, search and payments in one product.",
    techStack: ["Next.js", "TypeScript", "MongoDB", "Stripe", "NextAuth"],
    category: "Event Management",
    longDescription:
      "A full-stack event platform covering the whole journey, from publishing an event to selling the last ticket. Organizers create and manage events with a rich text editor, attendees find them through search and filters, and Stripe handles ticket payments.",
    features: [
      {
        icon: "calendar",
        title: "Create an event",
        text: "Organizers write and edit event pages with rich text.",
      },
      {
        icon: "ticket",
        title: "Sell tickets",
        text: "Payments through Stripe.",
      },
      {
        icon: "search",
        title: "Find the right event",
        text: "Advanced search and filtering.",
      },
      {
        icon: "gauge",
        title: "Personal dashboard",
        text: "Every event you booked or organized, in one place.",
      },
      {
        icon: "lock",
        title: "Secure accounts",
        text: "User authentication built in.",
      },
      {
        icon: "phone",
        title: "Any screen",
        text: "Works on mobile and desktop.",
      },
    ],
    isNDA: false,
  },
];

export const experiences: Experience[] = [
  {
    title: "Software Development Engineer 2",
    company: "Zignuts Technolab",
    location: "Gandhinagar, Gujarat",
    duration: "July 2025 – Present",
    description:
      "I lead a team of 4 to 5 engineers building an AI platform with 9 agents and 2,000+ actions, and I work directly with clients on scope and trade-offs. I built its AI safety layer, with 3 levels of access checks and human approval, and designed end-to-end payload encryption across 7 backend services and every app. I led the fixes from an OWASP mobile security audit, moved the mobile app from a WebView shell to fully native React Native with offline-first chat, and built a Slack workspace migration pipeline. So far I have shipped 340+ merged pull requests across 12 repositories.",
    skills: [
      "Multi-Agent Systems",
      "LangGraph",
      "MCP",
      "RAG",
      "Vector Search",
      "Tool Calling",
      "Context Engineering",
      "LLM Evaluation",
      "AI Guardrails",
      "Human-in-the-Loop AI",
      "Voice AI",
      "Multimodal AI",
      "Agentic Coding",
      "Python",
      "Django",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "React Native",
      "iOS",
      "Android",
      "Offline-First Apps",
      "WebSockets",
      "PostgreSQL",
      "Redis",
      "Payload Encryption",
      "OAuth and PKCE",
      "Security Audits",
      "Jest",
      "Docker",
      "CI/CD",
      "AI Monitoring",
      "Team Leadership",
      "Mentoring",
      "Code Review",
      "Technical Planning",
      "Decision Making",
      "Product Thinking",
    ],
    type: "work",
  },
  {
    title: "Software Development Engineer",
    company: "Zignuts Technolab",
    location: "Gandhinagar, Gujarat",
    duration: "July 2024 – June 2025",
    description:
      "I owned the frontend of 2 client products end to end, from architecture to estimates and releases, working directly with each client. I architected the frontend of a 15+ module multi-site work order platform, with a shared design system and role-based access, and integrated the 9 API services behind its work order flows, drag-and-drop planning board and real-time alerts. I also introduced Cypress end-to-end testing and built live, role-based budget and time dashboards for a resource planning platform.",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "MySQL",
      "Firebase",
      "Storybook",
      "Cypress",
      "Client Communication",
      "Requirements Gathering",
    ],
    type: "work",
  },
  {
    title: "Junior Web Developer",
    company: "Zignuts Technolab",
    location: "Gandhinagar, Gujarat",
    duration: "July 2023 – June 2024",
    description:
      "I built a B2B and B2C storefront with role-based pricing, serving trade and retail customers from one codebase. I built scheduled sync jobs with third-party APIs so stock and prices stay current without manual work, and automated Excel reports and order summaries for the business team.",
    skills: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Material UI",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
    ],
    type: "work",
  },
  {
    title: "Web Developer Intern",
    company: "Zignuts Technolab",
    location: "Gandhinagar, Gujarat",
    duration: "Jan 2023 – June 2023",
    description:
      "I shipped responsive React.js screens and REST API integrations for live client projects, and was hired full-time after 6 months.",
    skills: ["React.js", "HTML5", "CSS3", "Git"],
    type: "work",
  },
  {
    title: "Bachelor's in Information & Technology",
    company: "Charusat University",
    location: "Changa, Gujarat",
    duration: "2019 – 2023",
    description:
      "Completed Bachelor's degree in Information & Technology, gaining expertise in software development and web technologies. Built a strong foundation in programming paradigms and software engineering principles.",
    skills: [
      "Data Structures",
      "Algorithms",
      "Web Development",
      "Database Systems",
    ],
    type: "education",
  },
];

// Education Data for Knowledge Section
export const education = {
  academic: [
    {
      degree: "B.Tech in Information Technology",
      institution: "Charusat University",
      location: "Changa, Gujarat",
      duration: "2019 – 2023",
      cgpi: "8.99",
      description:
        "Graduated with distinction, with a focus on software engineering, data structures and databases.",
    },
  ],
  professional: [
    {
      title: "Full Stack Development with MERN",
      provider: "Cisco thingqBator",
      year: "2024",
      description:
        "Successfully completed an extensive training program focused on the MERN stack (MongoDB, Express.js, React, Node.js). Developed end-to-end full-stack applications with a focus on scalable architecture and modern web practices.",
      skills: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "REST APIs",
        "MERN Stack",
      ],
      credentialUrl:
        "https://thingqbator.s3.ap-south-1.amazonaws.com/1769337342198_SarjuDharsandiya_Course-Excellence.pdf",
    },
    {
      title: "React Native Mastery",
      provider: "Hitesh Choudhary, YouTube",
      year: "Completed",
      description:
        "A project-based series on building native iOS and Android apps with React Native, from first screen to native modules.",
      skills: ["React Native", "iOS", "Android", "Native Modules"],
      credentialUrl:
        "https://www.youtube.com/playlist?list=PLRAV69dS1uWSjBBJ-egNNOd4mdblt1P4c",
    },
    {
      title: "Full-Stack Apps with Supabase",
      provider: "YouTube",
      year: "Completed",
      description:
        "Database design, authentication and row-level security on PostgreSQL.",
      skills: [
        "PostgreSQL",
        "Supabase",
        "Authentication",
        "Row-Level Security",
      ],
      credentialUrl: "https://youtu.be/Q7P20fHJlm4",
    },
    {
      title: "System Design Primer",
      provider: "Open source, GitHub",
      year: "Completed",
      description:
        "How large systems are designed: load balancing, caching, database scaling and service boundaries.",
      skills: [
        "Scalability",
        "Caching",
        "Load Balancing",
        "System Architecture",
      ],
      credentialUrl: "https://github.com/donnemartin/system-design-primer",
    },
  ],
  learning: [
    {
      title: "Agentic AI",
      provider: "DeepLearning.AI, Andrew Ng",
      year: "AI workflows",
      description:
        "Building systems that act through multi-step workflows: breaking down tasks, choosing how much autonomy to give, and evaluating the results.",
      skills: ["AI Agents", "Task Decomposition", "Evaluation"],
      credentialUrl: "https://www.deeplearning.ai/courses/agentic-ai",
    },
    {
      title: "Retrieval Augmented Generation (RAG)",
      provider: "DeepLearning.AI, Zain Hasan",
      year: "RAG",
      description:
        "Designing, building and evaluating production-ready RAG systems in Python.",
      skills: ["Python", "RAG", "Retrieval", "Evaluation"],
      credentialUrl:
        "https://www.deeplearning.ai/courses/retrieval-augmented-generation",
    },
    {
      title: "Introduction to LangGraph",
      provider: "LangChain Academy",
      year: "Python agents",
      description:
        "Agent workflows in Python as graphs, with state, memory and a human in the loop.",
      skills: ["Python", "LangGraph", "Memory", "Human in the Loop"],
      credentialUrl: "https://academy.langchain.com/courses/intro-to-langgraph",
    },
    {
      title: "Introduction to Model Context Protocol",
      provider: "Anthropic Academy",
      year: "MCP",
      description:
        "Building MCP servers and clients in Python, so AI models can use real tools and data.",
      skills: ["Python", "MCP", "Tools", "Resources", "Prompts"],
      credentialUrl:
        "https://anthropic.skilljar.com/introduction-to-model-context-protocol",
    },
    {
      title: "Claude Code in Action",
      provider: "Anthropic Academy",
      year: "AI coding",
      description: "Using a coding agent on real development work.",
      skills: ["Claude Code", "AI-Assisted Development"],
      credentialUrl: "https://anthropic.skilljar.com/claude-code-in-action",
    },
    {
      title: "FastAPI User Guide",
      provider: "Official documentation",
      year: "Python APIs",
      description:
        "The official guide to building typed, tested Python APIs, the layer that sits behind most AI features.",
      skills: ["Python", "FastAPI", "REST APIs"],
      credentialUrl: "https://fastapi.tiangolo.com/tutorial/",
    },
  ],
};

export const mantras = [
  "AI explains. Rules decide.",
  "Solve the problem behind the request.",
  "If I can't explain a line, it doesn't ship.",
  "Sometimes the best feature is the one we leave out.",
];

// Fixed links, so a shared CV link keeps working after the file is updated.
// Bump CV_VERSION after each CV rebuild so browsers skip their cached copy.
export const CV_VERSION = "2027-01-01b";
export const cvs = [
  {
    label: "Main CV",
    role: "AI-Powered Software Development Engineer 2",
    href: "/Sarju_Dharsandiya_CV.pdf",
  },
  {
    label: "React Native",
    role: "Mobile Developer",
    href: "/cv/Sarju_Dharsandiya_React_Native_Developer_CV.pdf",
  },
  {
    label: "Full Stack",
    role: "Full Stack Developer",
    href: "/cv/Sarju_Dharsandiya_Full_Stack_Developer_CV.pdf",
  },
  {
    label: "Frontend",
    role: "Frontend Developer",
    href: "/cv/Sarju_Dharsandiya_Frontend_Developer_CV.pdf",
  },
  {
    label: "Backend",
    role: "Backend Developer",
    href: "/cv/Sarju_Dharsandiya_Backend_Developer_CV.pdf",
  },
];

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "process", label: "AI Process" },
  { id: "projects", label: "Projects" },
  { id: "hire", label: "Hire Me" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const leadership = [
  {
    title: "Set a clear direction",
    text: "Everyone knows what we are building, who it is for and what comes first.",
  },
  {
    title: "Own the outcome",
    text: "When something slips, I say so early and bring a plan. The credit goes to the team.",
  },
  {
    title: "Help people grow",
    text: "I pair, explain the why in code reviews and hand over real ownership, not only tasks.",
  },
  {
    title: "Keep clients in the loop",
    text: "Plain language, honest estimates and no surprises at the end.",
  },
  {
    title: "Decide with reasons",
    text: "I weigh the options with the team, choose one and explain the trade-off.",
  },
  {
    title: "Clear the way",
    text: "Blockers and vague requirements come to me first, so the team can keep building.",
  },
];

export const aiProcess = [
  {
    title: "Specify first",
    text: "I write down the behavior, the limits and what done looks like before any code exists. A clear spec is what turns a coding agent from a guesser into a teammate.",
  },
  {
    title: "Delegate in parallel",
    text: "I split work into independent pieces and run coding agents side by side, each in its own branch with shared project rules, so speed never costs consistency.",
  },
  {
    title: "Keep facts out of the model",
    text: "In the products I build, AI understands and explains. Prices, limits and permissions come from rules and data that can be traced and tested.",
  },
  {
    title: "Verify everything",
    text: "I review the changes, run the tests and use the feature myself before it ships. If I can't explain a line, it doesn't go in.",
  },
];

// Counted from git history in December 2026: own commits only, merges excluded.
export const results = [
  {
    value: personalInfo.experience.replace(" years", ""),
    label: "years building software",
  },
  { value: "4–5", label: "engineers on the team I lead" },
  {
    value: "1,900+",
    label: "commits to one AI platform in 2026, across 13 codebases",
  },
  { value: "9", label: "specialist AI agents on that platform" },
  { value: "2,000+", label: "actions those agents can take for users" },
  { value: "4", label: "platforms shipped to: web, desktop, iOS and Android" },
];

export const offers = [
  {
    who: "For clients",
    title: "Bring me the idea",
    text: "You have a product to build, or one that should do more with AI. You talk to me directly, from the first call to launch.",
    points: [
      "AI agents and assistants inside your product",
      "Web, iOS and Android apps, from idea to release",
      "Clear scope, plain-language updates and tested work",
    ],
    action: "Start a project",
    subject: "A project for you",
  },
  {
    who: "For companies",
    title: "Add me to the team",
    text: "You need an engineer who can own a product area, lead people and still write the code.",
    points: [
      "AI and full-stack engineering roles",
      "Experience leading a team of 4 to 5 engineers",
      "Comfortable with clients, designers and product owners",
    ],
    action: "Talk about a role",
    subject: "A role for you",
  },
];
