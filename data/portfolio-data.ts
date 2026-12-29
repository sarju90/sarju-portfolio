// Data for Sarju Dharsandiya Portfolio
import { Skill, Project, Experience } from '@/types';

export const personalInfo = {
  name: "Sarju Dharsandiya",
  title: "AI-First Software Engineer",
  tagline: "Transforming ideas into seamless digital experiences.",
  email: "dharsandiyasarju.it@gmail.com",
  phone: "+91 9016161800",
  location: "Rajkot, Gujarat, India",
  github: "https://github.com/sarju90",
  linkedin: "https://linkedin.com/in/sarju-dharsandiya",
  whatsapp: "https://wa.me/919016161800",
  cv: "https://drive.google.com/file/d/1kIkyRKwbeghlwYsDnRX_1uLluBoLMOX_/view?usp=drive_link",
  experience: "3+ years",
  education: "B.Tech in Information & Technology",
  bio: `Hi! I'm Sarju Dharsandiya, a passionate and dedicated software development engineer with a deep love for creating scalable, innovative web solutions. Over the years, I've honed my skills in designing elegant front-end interfaces and building robust back-end systems.

My journey began with a curiosity for technology, which quickly grew into a career that I am immensely proud of. I believe in staying ahead of the curve, continuously learning, and adopting the latest technologies to deliver exceptional results for my clients and projects.

Outside of coding, I enjoy exploring new technologies, contributing to open-source projects, and mentoring aspiring developers to help them achieve their goals.`
};

export const skills: Skill[] = [
  { name: "AI Agents", category: "AI Engineering" },
  { name: "LLM Integration", category: "AI Engineering" },
  { name: "RAG", category: "AI Engineering" },
  { name: "LangGraph", category: "AI Engineering" },
  { name: "Prompt Engineering", category: "AI Engineering" },
  { name: "Claude API", category: "AI Engineering" },
  { name: "OpenAI API", category: "AI Engineering" },
  { name: "Gemini API", category: "AI Engineering" },
  { name: "Claude Code", category: "AI Engineering" },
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
      "Specialist AI agents coordinated through a LangGraph pipeline",
      "Retrieval over company knowledge (RAG) with vector search",
      "Agent results shown as interactive cards, with confirmation before sensitive steps",
      "Role and organization level access control on everything the AI can read or do",
      "Fully native React Native app with real-time chat, voice notes and passkey sign-in",
      "AI-assisted merchandise design, from chat prompt to print-ready product",
      "End-to-end payload encryption shared by the Python services"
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
  },
  {
    title: "Smarty Shop",
    description: "A fast, mobile-first storefront focused on performance and a smooth path from browsing to cart.",
    techStack: ["Next.js", "React.js", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
    image: "/work/smarty-shop.jpg",
    category: "E-commerce",
    longDescription: "A storefront built to answer one question: how quick and effortless can online shopping feel? Server rendering and optimized images keep pages fast, filters make a large catalog easy to explore, and the cart responds instantly on any device.",
    features: [
      "Server-side rendering and image optimization with Next.js",
      "Product catalog with categories and filters",
      "Instant cart updates with Redux Toolkit",
      "Simulated checkout flow",
      "Mobile-first responsive design"
    ],
    isNDA: false
  },
  {
    title: "This Portfolio",
    description: "An interactive site where a pair of glasses reveals the code behind the interface.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Matter.js"],
    category: "Portfolio",
    longDescription: "You are looking at it. Visitors view the interface through a pair of glasses and see the code layer underneath, throw skills around in a physics simulation, and scroll through type that stretches as they move. All of it works from the keyboard and calms down for people who prefer less motion.",
    features: [
      "Interactive glasses that reveal the source layer",
      "Real-time physics for the skills section",
      "Scroll-driven storytelling with Framer Motion",
      "Variable type that responds to scroll and pointer",
      "Reduced-motion and keyboard support",
      "Search and social sharing metadata"
    ],
    isNDA: false
  }
];

export const experiences: Experience[] = [
  {
    title: "Software Development Engineer",
    company: "Zignuts Technolab",
    location: "Gandhinagar, Gujarat",
    duration: "Aug 2025 – Present",
    description: "Building AI-powered products across web, mobile and backend. I develop web applications with React.js and Next.js, a fully native React Native app for iOS and Android, and Python services behind AI agents. I work closely with designers and backend teams to ship clean, accessible interfaces.",
    skills: ["React.js", "Next.js", "TypeScript", "React Native", "Python", "Django", "AI Agents", "LLM Integration"],
    type: "work"
  },
  {
    title: "Jr. Software Development Engineer",
    company: "Zignuts Technolab",
    location: "Gandhinagar, Gujarat",
    duration: "Aug 2023 – June 2025",
    description: "Worked as Junior Software Development Engineer, contributing to various web development projects. Assisted in building responsive UIs and integrating APIs using React.js. Gained hands-on experience with JavaScript, state management, and frontend workflows.",
    skills: ["React.js", "Next.js", "TypeScript", "HTML5", "CSS3", "JavaScript (ES6+)", "Git"],
    type: "work"
  },
  {
    title: "Internship",
    company: "Zignuts Technolab",
    location: "Gandhinagar, Gujarat",
    duration: "Jan 2023 – June 2023",
    description: "Worked as an intern, contributing to various web development projects. Assisted in building responsive UIs and integrating APIs using React.js. Gained hands-on experience with JavaScript, state management, and basic frontend workflows.",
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
      title: "Advanced React.js Development",
      provider: "Meta (Facebook)",
      year: "2023",
      description: "Comprehensive certification covering advanced React concepts, performance optimization techniques, and modern development practices.",
      skills: ["React.js", "React Hooks", "Context API", "Performance Optimization"],
      credentialUrl: "https://www.coursera.org/account/accomplishments/professional-cert/react"
    },
    {
      title: "Next.js Conference 2023",
      provider: "Vercel",
      year: "Oct 2023",
      description: "Attended virtual conference learning about latest Next.js features, performance improvements, and modern deployment strategies.",
      skills: ["Next.js 14", "App Router", "Server Components", "Edge Runtime"],
      credentialUrl: "https://nextjs.org/conf"
    },
    {
      title: "Frontend Masters Workshop",
      provider: "Frontend Masters",
      year: "2023",
      description: "Intensive workshop covering advanced frontend development techniques, testing strategies, and modern tooling.",
      skills: ["TypeScript", "Testing", "Performance", "Accessibility"],
      credentialUrl: "https://frontendmasters.com/"
    },
    {
      title: "JavaScript Algorithms Bootcamp",
      provider: "Udemy",
      year: "2022",
      description: "Intensive bootcamp focusing on algorithmic thinking, data structure implementation, and coding interview preparation.",
      skills: ["Algorithms", "Data Structures", "Problem Solving", "Big O Notation"],
      credentialUrl: "https://www.udemy.com/certificate/javascript-algorithms"
    }
  ],
  lifelong: [
    {
      title: "Supabase Crash Course - Build a Full Stack App",
      source: "YouTube / Video",
      duration: "Ongoing",
      status: "in-progress" as const,
      description: "Comprehensive introduction to Supabase. This full course covers database management, authentication, and standard backend patterns for modern web apps.",
      topics: ["Supabase", "Database Design", "Auth & RLS", "PostgreSQL"],
      url: "https://youtu.be/Q7P20fHJlm4?si=7H_bJK62iJloU2ZI"
    },
    {
      title: "React Native CLI - Step by Step",
      source: "YouTube / Hitesh Choudhary",
      duration: "Ongoing",
      status: "in-progress" as const,
      description: "A complete playlist by Hitesh Choudhary covering React Native CLI. Learning to build native Android and iOS apps with advanced concepts and hooks.",
      topics: ["React Native", "Mobile Dev", "Hooks", "Native Modules"],
      url: "https://www.youtube.com/playlist?list=PLRAV69dS1uWSjBBJ-egNNOd4mdblt1P4c"
    },
    {
      title: "Next.js Full Course - Beginner to Advanced (7 Hrs)",
      source: "YouTube / Codevolution",
      duration: "Completed",
      status: "completed" as const,
      description: "The complete guide by Codevolution. A 7-hour deep dive covering every aspect of Next.js from routing and rendering to advanced server actions and deployment.",
      topics: ["Next.js 15", "App Router", "Server Components", "Data Fetching"],
      url: "https://www.youtube.com/watch?v=ZjAqacIC_3c"
    },
    {
      title: "Namaste JavaScript (Advanced JS)",
      source: "YouTube / Akshay Saini",
      duration: "Completed",
      status: "completed" as const,
      description: "Mastering the core engines of JavaScript. Deep understanding of Hoisting, Closures, Event Loop, Prototypes, and Asynchronous JS under the hood.",
      topics: ["Closures", "Event Loop", "Promises", "Execution Context"],
      url: "https://www.youtube.com/playlist?list=PLlasXeu85E9cQ32gLCvAvr9vNaUccPVNP"
    },
    {
      title: "System Design Primer",
      source: "GitHub / YouTube",
      duration: "Completed",
      status: "completed" as const,
      description: "Learning how to design large-scale systems. Covering load balancing, caching strategies, database sharding, and microservices architecture.",
      topics: ["Scalability", "System Architecture", "Load Balancing", "Caching"],
      url: "https://github.com/donnemartin/system-design-primer"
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
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
