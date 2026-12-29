// Data for Sarju Dharsandiya Portfolio
import { Skill, Project, Experience } from '@/types';

export const personalInfo = {
  name: "Sarju Dharsandiya",
  title: "Senior AI-Powered Software Development Engineer",
  tagline: "I build AI products people can trust, from agent to interface.",
  email: "dharsandiyasarju.it@gmail.com",
  phone: "+91 9016161800",
  location: "Rajkot, Gujarat, India",
  github: "https://github.com/sarju90",
  linkedin: "https://linkedin.com/in/sarju-dharsandiya",
  whatsapp: "https://wa.me/919016161800",
  cv: "https://drive.google.com/file/d/1kIkyRKwbeghlwYsDnRX_1uLluBoLMOX_/view?usp=drive_link",
  experience: "4+ years",
  education: "B.Tech in Information & Technology",
  bio: `I'm Sarju, a senior AI-powered software development engineer who builds full-stack products end to end: the agents, the services behind them, and the web and mobile apps people actually touch.

I started as an intern in 2023 and now lead a team of 4 to 5 engineers across React, Next.js, React Native and Python. I work directly with clients: I listen for the problem behind the request, agree on what matters most, and turn it into a plan the team can ship.

I think about the product before the code: who it helps, what it changes for them, and what we can leave out. Then I care about the parts that make it dependable, from access control and tests to honest error states.`
};

export const skills: Skill[] = [
  { name: "Multi-Agent Systems", category: "AI Engineering" },
  { name: "LangGraph", category: "AI Engineering" },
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
  { name: "Docker", category: "Quality and Delivery" },
  { name: "Git", category: "Quality and Delivery" },
];

// Client work is described by what it does. Never name the client, here or in comments.
export const projects: Project[] = [
  {
    title: "Multi-Agent AI Platform for the Music Industry",
    description: "One workspace for running a music business, with an AI assistant that takes action across tours, royalties, travel and merchandise.",
    techStack: ["React Native", "Next.js", "Python", "Django", "LangGraph", "PostgreSQL", "WebSockets", "TypeScript"],
    category: "AI Agents",
    longDescription: "A large operations platform for labels, managers and artists, on web, desktop, iOS and Android. At its centre is a conversational assistant: it works out what the user wants, checks what they are allowed to do, plans the steps and hands the job to a specialist agent. Answers stream back as interactive cards, so people can review and approve work without leaving the chat. I work across the stack, from the native mobile app and web interface to the Python services behind the agents.",
    features: [
      "Nine specialist AI agents coordinated through a LangGraph pipeline",
      "Connectors for Gmail, Slack, Notion, Google Calendar, Drive and Sheets",
      "Retrieval over company knowledge (RAG) with vector search",
      "Agent results shown as interactive cards, with confirmation before sensitive steps",
      "Role and organization level access control on everything the AI can read or do",
      "Native iOS and Android app with real-time chat, voice notes and passkey sign-in",
      "AI-assisted merchandise design, from chat prompt to print-ready product",
      "End-to-end payload encryption shared by the Python services"
    ],
    numbers: [
      { value: "9", label: "specialist AI agents behind one assistant" },
      { value: "2,000+", label: "actions the agents can take" },
      { value: "6", label: "outside apps supported, including Gmail, Slack and Notion" },
    ],
    isNDA: true
  },
  {
    title: "AI Farming Assistant",
    description: "Plans a small farmer's whole season on their own land, then changes the plan when the weather does. Works by voice in three languages.",
    techStack: ["React Native", "Next.js", "FastAPI", "Python", "PostGIS", "Claude API", "OpenAI API", "Gemini API"],
    category: "AI and Agriculture",
    longDescription: "A field app for farmers with a basic phone and little time to read, built with a team at a company hackathon. They mark their land, choose a crop and get one clear job for today, with the reason behind it. Ask a question by voice and the answer is read aloud in English, Hindi or Gujarati. The key design decision is about trust: AI explains and understands, but every dose, limit and price comes from an approved rule with its source, never from the model.",
    features: [
      "Voice questions with spoken answers in English, Hindi and Gujarati",
      "Leaf photo checks where AI looks at every image twice",
      "Season plans that adapt to rain, heat and wind forecasts",
      "Field edges found with one tap, and the farm shown in 3D",
      "Satellite greenness tracking for each plot",
      "Live market prices with profit and loss estimates",
      "Rules engine that keeps AI from inventing numbers"
    ],
    numbers: [
      { value: "3", label: "spoken languages: English, Hindi, Gujarati" },
      { value: "3", label: "AI providers: Claude, OpenAI, Gemini" },
      { value: "2", label: "AI checks on every leaf photo" },
    ],
    isNDA: false
  },
  {
    title: "AI-Driven Resource Management Platform",
    description: "Forecasts resource demand and recommends who should work on what, so teams can plan ahead instead of reacting.",
    techStack: ["React", "TypeScript", "Redux", "TanStack Query", "Ant Design", "Styled Components", "Cypress"],
    category: "AI and Resource Planning",
    longDescription: "An AI-driven platform that helps businesses decide how to staff their projects. It predicts future resource demand, suggests smart team assignments, and puts capacity, budgets and timelines in one place. The interface turns those predictions into something a manager can act on: interactive Gantt charts, live dashboards and clear workload views.",
    features: [
      "Predictive forecasting of future resource demand",
      "Smart team assignments that balance workload and capacity",
      "Interactive Gantt charts with task dependencies",
      "Real-time dashboards for utilization, budget and time",
      "Templates and automation for repeatable workflows",
      "Integrations with QuickBooks and Asana",
      "End-to-end test coverage with Cypress"
    ],
    numbers: [
      { value: "2", label: "business tools connected" },
      { value: "1", label: "view of people, budget, time" },
    ],
    isNDA: true
  },
  {
    title: "AI Resume Analyzer and Builder",
    description: "Scores a resume the way hiring software reads it, then uses AI to explain exactly what to improve.",
    techStack: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Gemini API", "Capacitor"],
    category: "AI and Careers",
    longDescription: "A full-stack product I built on my own for job seekers. Upload a PDF or Word resume and the AI returns a compatibility score with specific, prioritized improvements. From there, users edit in a resume builder, choose a template and export the result. It includes accounts, payments and mobile builds from the same codebase.",
    features: [
      "AI scoring against applicant tracking system criteria",
      "Specific suggestions instead of generic tips",
      "Text extraction from PDF and Word files",
      "Resume builder with templates and PDF export",
      "Email and Google sign-in",
      "Integrated online payments",
      "iOS and Android builds through Capacitor"
    ],
    numbers: [
      { value: "8", label: "resume templates" },
      { value: "3", label: "platforms: web, iOS, Android" },
      { value: "1", label: "developer, from idea to payments" },
    ],
    isNDA: false
  },
  {
    title: "Asset & Work Order Management Platform",
    description: "One system for assets, parts, people and work orders across many locations, with access controlled by role.",
    techStack: ["Next.js", "TypeScript", "Firebase", "ApexCharts", "Semantic UI", "Context API"],
    category: "SaaS Platform",
    longDescription: "A multi-location SaaS platform that replaces scattered tracking with one source of truth for operations teams. Managers assign work, follow team performance and control inventory for each location, while a detailed permission system makes sure every person sees only what their role allows.",
    features: [
      "Role and permission based access across the whole interface",
      "Real-time push notifications through Firebase",
      "Performance and inventory analytics with ApexCharts",
      "Localization with full right-to-left language support",
      "Location-level tracking of assets, parts and people",
      "Predictable shared state with the Context API"
    ],
    numbers: [
      { value: "15+", label: "modules, from work orders to inventory" },
      { value: "2", label: "languages, English and Arabic" },
      { value: "1", label: "system for every location" },
    ],
    isNDA: true
  },
  {
    title: "B2B & B2C E-commerce Platform",
    description: "One storefront serving trade and retail customers, each with their own pricing and always-current stock.",
    techStack: ["React.js", "Node.js", "REST API"],
    category: "E-commerce",
    longDescription: "A full-stack commerce platform that serves business and retail buyers from a single codebase. Prices change with the customer's role, stock and pricing stay in step with third-party systems through scheduled jobs, and regional customization and local payment gateways make checkout feel native to each market.",
    features: [
      "Role-specific pricing for business and retail customers",
      "Automated stock and price syncing with third-party APIs",
      "Scheduled background jobs that keep data current",
      "Multiple local payment gateway integrations",
      "Custom Excel reports and order summaries"
    ],
    numbers: [
      { value: "2", label: "customer types, trade and retail" },
      { value: "1", label: "codebase serving both" },
    ],
    isNDA: true
  },
  {
    title: "Luxury Resort Booking System",
    description: "Real-time booking for marinas, boats, rooms and event spaces, with payment and approvals built in.",
    techStack: ["React.js", "Node.js", "PayFast"],
    category: "Hospitality",
    longDescription: "A booking platform that brings four very different kinds of reservation into one simple flow. Guests check live availability on a calendar and pay securely online, while staff manage facilities, approvals and bookings from a dedicated admin panel.",
    features: [
      "Calendar booking with real-time availability",
      "Separate guest and admin panels",
      "Secure online payments through PayFast",
      "Role-based approval workflow for bookings",
      "Live status updates for every facility"
    ],
    numbers: [
      { value: "4", label: "kinds of reservation: marinas, boats, rooms and events" },
      { value: "2", label: "panels, for guests and staff" },
      { value: "1", label: "booking flow for all of them" },
    ],
    isNDA: true
  },
  {
    title: "Shofy",
    description: "A full-stack commerce product: customer storefront, admin dashboard, payments and order tracking.",
    techStack: ["Next.js", "TypeScript", "MongoDB", "Stripe", "Redux Toolkit", "Cloudinary"],
    image: "/work/shofy.jpg",
    category: "E-commerce",
    longDescription: "A complete commerce product built end to end, from the database to the checkout button. Shoppers get a fast storefront with secure payments and order tracking. Merchants get an admin dashboard to run products, inventory and orders without touching code.",
    features: [
      "Full-stack architecture with a dedicated admin panel",
      "Secure payments with Stripe",
      "Order tracking and history for customers",
      "Product and inventory management for merchants",
      "Optimized image delivery through Cloudinary",
      "Global state management with Redux Toolkit"
    ],
    isNDA: false
  },
  {
    title: "EventHive",
    description: "Create, discover and sell tickets to events, with authentication, search and payments in one product.",
    techStack: ["Next.js", "TypeScript", "MongoDB", "Stripe", "NextAuth"],
    category: "Event Management",
    longDescription: "A full-stack event platform covering the whole journey, from publishing an event to selling the last ticket. Organizers create and manage events with a rich text editor, attendees find them through search and filters, and Stripe handles ticket payments.",
    features: [
      "Secure user authentication",
      "Event creation and editing with rich text",
      "Ticket sales through Stripe",
      "Advanced search and filtering",
      "Personal dashboard for booked and organized events",
      "Responsive layout for mobile and desktop"
    ],
    isNDA: false
  }
];

export const experiences: Experience[] = [
  {
    title: "Software Development Engineer 2",
    company: "Zignuts Technolab",
    location: "Gandhinagar, Gujarat",
    duration: "Aug 2025 – Present",
    description: "I lead a team of 4 to 5 engineers building AI-powered products across web and mobile. I work directly with clients to understand the business need, shape the scope and explain trade-offs in plain language, then plan the work, review code and keep releases moving. I stay hands-on too, with React.js, Next.js, a native React Native app and the Python services behind AI agents.",
    skills: ["Team Leadership", "Client Communication", "Product Thinking", "React.js", "Next.js", "TypeScript", "React Native", "Python", "Multi-Agent Systems", "RAG"],
    type: "work"
  },
  {
    title: "Jr. Software Development Engineer",
    company: "Zignuts Technolab",
    location: "Gandhinagar, Gujarat",
    duration: "Aug 2023 – June 2025",
    description: "Built client-facing SaaS and e-commerce products with React.js and Next.js. Delivered role-based interfaces, API integrations, analytics dashboards and right-to-left language support, and took features from design through to release.",
    skills: ["React.js", "Next.js", "TypeScript", "HTML5", "CSS3", "JavaScript (ES6+)", "Git"],
    type: "work"
  },
  {
    title: "Internship",
    company: "Zignuts Technolab",
    location: "Gandhinagar, Gujarat",
    duration: "Jan 2023 – June 2023",
    description: "Built responsive interfaces and connected them to APIs with React.js on live client projects, and earned a full-time engineering role.",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Git"],
    type: "work"
  },
  {
    title: "Bachelor's in Information & Technology",
    company: "Charusat University",
    location: "Changa, Gujarat",
    duration: "2019 – 2023",
    description: "Completed Bachelor's degree in Information & Technology, gaining expertise in software development and web technologies. Built a strong foundation in programming paradigms and software engineering principles.",
    skills: ["Data Structures", "Algorithms", "Web Development", "Database Systems"],
    type: "education"
  }
];

// Education Data for Knowledge Section
export const education = {
  academic: [
    {
      degree: "Bachelor of Technology (B.Tech)",
      institution: "Charusat University",
      location: "Changa, Gujarat",
      duration: "2019 – 2023",
      cgpi: "8.99",
      description: "Specialized in Information Technology with a focus on software development, data structures, and modern web technologies. Built a strong foundation in programming paradigms and software engineering principles.",
      subjects: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Database Management Systems",
        "Computer Networks",
        "Software Engineering",
        "Web Development",
        "Operating Systems",
        "Computer Graphics"
      ],
      achievements: [
        "Graduated with Distinction (CGPI 8.99/10)",
        "Active member of coding club and tech societies",
        "Participated in multiple hackathons and coding competitions",
        "Led team projects and collaborative development initiatives"
      ]
    },
    {
      degree: "Higher Secondary Education",
      institution: "Gujarat Secondary and Higher Secondary Education Board",
      location: "Rajkot, Gujarat",
      duration: "2017 – 2019",
      description: "Completed higher secondary education with Science stream, focusing on Mathematics, Physics, and Computer Science. Developed strong analytical and problem-solving skills.",
      subjects: [
        "Mathematics",
        "Physics",
        "Chemistry",
        "Computer Science",
        "English"
      ],
      achievements: [
        "Active participation in science exhibitions and competitions",
        "School-level programming competition winner",
        "Mathematics and Computer Science merit recognition"
      ]
    }
  ],
  professional: [
    {
      title: "Full Stack Development with MERN",
      provider: "Cisco thingqBator",
      year: "2024",
      description: "Successfully completed an extensive training program focused on the MERN stack (MongoDB, Express.js, React, Node.js). Developed end-to-end full-stack applications with a focus on scalable architecture and modern web practices.",
      skills: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "MERN Stack"],
      credentialUrl: "https://thingqbator.s3.ap-south-1.amazonaws.com/1769337342198_SarjuDharsandiya_Course-Excellence.pdf"
    },
    {
      title: "React Native Mastery",
      provider: "Hitesh Choudhary, YouTube",
      year: "Completed",
      description: "A project-based series on building native iOS and Android apps with React Native, from first screen to native modules.",
      skills: ["React Native", "iOS", "Android", "Native Modules"],
      credentialUrl: "https://www.youtube.com/playlist?list=PLRAV69dS1uWSjBBJ-egNNOd4mdblt1P4c"
    },
    {
      title: "Full-Stack Apps with Supabase",
      provider: "YouTube",
      year: "Completed",
      description: "Database design, authentication and row-level security on PostgreSQL.",
      skills: ["PostgreSQL", "Supabase", "Authentication", "Row-Level Security"],
      credentialUrl: "https://youtu.be/Q7P20fHJlm4"
    },
    {
      title: "System Design Primer",
      provider: "Open source, GitHub",
      year: "Completed",
      description: "How large systems are designed: load balancing, caching, database scaling and service boundaries.",
      skills: ["Scalability", "Caching", "Load Balancing", "System Architecture"],
      credentialUrl: "https://github.com/donnemartin/system-design-primer"
    }
  ],
  learning: [
    {
      title: "Agentic AI",
      provider: "DeepLearning.AI, Andrew Ng",
      year: "AI workflows",
      description: "Building systems that act through multi-step workflows: breaking down tasks, choosing how much autonomy to give, and evaluating the results.",
      skills: ["AI Agents", "Task Decomposition", "Evaluation"],
      credentialUrl: "https://www.deeplearning.ai/courses/agentic-ai"
    },
    {
      title: "Retrieval Augmented Generation (RAG)",
      provider: "DeepLearning.AI, Zain Hasan",
      year: "RAG",
      description: "Designing, building and evaluating production-ready RAG systems in Python.",
      skills: ["Python", "RAG", "Retrieval", "Evaluation"],
      credentialUrl: "https://www.deeplearning.ai/courses/retrieval-augmented-generation"
    },
    {
      title: "Introduction to LangGraph",
      provider: "LangChain Academy",
      year: "Python agents",
      description: "Agent workflows in Python as graphs, with state, memory and a human in the loop.",
      skills: ["Python", "LangGraph", "Memory", "Human in the Loop"],
      credentialUrl: "https://academy.langchain.com/courses/intro-to-langgraph"
    },
    {
      title: "Introduction to Model Context Protocol",
      provider: "Anthropic Academy",
      year: "MCP",
      description: "Building MCP servers and clients in Python, so AI models can use real tools and data.",
      skills: ["Python", "MCP", "Tools", "Resources", "Prompts"],
      credentialUrl: "https://anthropic.skilljar.com/introduction-to-model-context-protocol"
    },
    {
      title: "Claude Code in Action",
      provider: "Anthropic Academy",
      year: "AI coding",
      description: "Using a coding agent on real development work.",
      skills: ["Claude Code", "AI-Assisted Development"],
      credentialUrl: "https://anthropic.skilljar.com/claude-code-in-action"
    },
    {
      title: "FastAPI User Guide",
      provider: "Official documentation",
      year: "Python APIs",
      description: "The official guide to building typed, tested Python APIs, the layer that sits behind most AI features.",
      skills: ["Python", "FastAPI", "REST APIs"],
      credentialUrl: "https://fastapi.tiangolo.com/tutorial/"
    }
  ]
};

export const mantras = [
  "Building scalable solutions with clean architecture and pixel-perfect precision.",
  "Simplicity is the soul of efficiency.",
  "First, solve the problem. Then, write the code.",
  "Clean code always looks like it was written by someone who cares.",
];

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "process", label: "AI Process" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const leadership = [
  { title: "Set a clear direction", text: "Everyone knows what we are building, who it is for and what comes first." },
  { title: "Own the outcome", text: "When something slips, I say so early and bring a plan. The credit goes to the team." },
  { title: "Help people grow", text: "I pair, explain the why in code reviews and hand over real ownership, not only tasks." },
  { title: "Keep clients in the loop", text: "Plain language, honest estimates and no surprises at the end." },
  { title: "Decide with reasons", text: "I weigh the options with the team, choose one and explain the trade-off." },
  { title: "Clear the way", text: "Blockers and vague requirements come to me first, so the team can keep building." },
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
  { value: personalInfo.experience.replace(" years", ""), label: "years building software" },
  { value: "4–5", label: "engineers on the team I lead" },
  { value: "1,900+", label: "commits to one AI platform in 2026, across 13 codebases" },
  { value: "9", label: "specialist AI agents on that platform" },
  { value: "2,000+", label: "actions those agents can take for users" },
  { value: "4", label: "platforms shipped to: web, desktop, iOS and Android" },
];
