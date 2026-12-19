export interface Project {
  id: string;
  title: string;
  category: 'Full-Stack' | 'Backend' | 'Frontend';
  description: string;
  longDescription: string;
  techStack: string[];
  features: string[];
  architecture: string;
  challenges: string;
  solutions: string;
  githubUrl: string;
  liveUrl?: string;
  demoCredentials?: {
    username?: string;
    password?: string;
    role?: string;
  }[];
}

export interface Course {
  title: string;
  provider: string;
  location: string;
  duration: string;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  credentialId?: string;
  link?: string;
}

export interface Service {
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface Skill {
  name: string;
  note: string;
}

// The site is served from /Portfolio-Fady on GitHub Pages; locally (npm run dev) from /.
const BASE_PATH = process.env.NODE_ENV === 'production' ? '/Portfolio-Fady' : '';

export const PERSONAL_INFO = {
  name: 'Fady Kaiser Gerges',
  title: 'Junior Full-Stack .NET Developer',
  email: 'fadykaiser2004@gmail.com',
  phone: '+20 120 157 5765',
  location: 'Cairo, Egypt',
  github: 'https://github.com/Fady519',
  linkedin: 'https://www.linkedin.com/in/fady-kaiser/',
  cv: {
    backend: `${BASE_PATH}/cv/Fady_Kaiser_Backend_Developer_CV.pdf`,
    frontend: `${BASE_PATH}/cv/Fady_Kaiser_Frontend_Developer_CV.pdf`,
    fullStack: `${BASE_PATH}/cv/Fady_Kaiser_FullStack_Developer_CV.pdf`
  },
  whatsapp: 'https://wa.me/201201575765',
  bio: 'Junior Full-Stack .NET Developer and Computer Science student at HTI (Class of 2027). I build complete web applications: ASP.NET Core Web APIs with EF Core and SQL Server on the backend, and React / Next.js with TypeScript on the frontend. My two full-stack projects are live with demo accounts, and in my graduation project, VaultShare, I built the React frontend and the in-browser encryption.',
  aboutCode: `var fady = new Developer {
  Name = "Fady Kaiser",
  Role = "Junior Full-Stack .NET Developer",
  Backend = new[] { "ASP.NET Core 10", "EF Core 10", "SQL Server", "SignalR", "Output Caching" },
  Frontend = new[] { "React 19", "Next.js 16", "TypeScript", "Tailwind CSS 4", "TanStack Query" },
  Architecture = new[] { "Layered (3-tier) Architecture", "Onion Architecture", "Repository & Unit of Work" },
  Quality = new[] { "xUnit (600+ test cases)", "Playwright", "Vitest", "k6 load tests" },
  Interests = new[] { "Clean Code", "Testing", "Knowing why a design works" },
  OpenTo = "Junior Full-Stack / Backend roles & internships"
};`
};

export const SKILLS: Record<'backend' | 'frontend' | 'architecture' | 'tools', Skill[]> = {
  backend: [
    { name: 'C#', note: 'Power Fitness and Velora APIs' },
    { name: 'ASP.NET Core Web API', note: 'Power Fitness (140+ endpoints) and Velora' },
    { name: 'Entity Framework Core', note: 'Migrations, specifications, RowVersion concurrency' },
    { name: 'SQL Server', note: 'Database for both full-stack projects' },
    { name: 'LINQ', note: 'Queries, paging and dashboard stats' },
    { name: 'ASP.NET Core MVC', note: 'Route Academy course projects' },
    { name: 'SignalR', note: 'Live staff notifications in Power Fitness' },
    { name: 'xUnit', note: '600+ integration test cases in Power Fitness, plus Velora' }
  ],
  frontend: [
    { name: 'React 19 & Next.js 16', note: 'Power Fitness, Velora, Admin Dashboard' },
    { name: 'TypeScript', note: 'Power Fitness, VaultShare, Admin Dashboard' },
    { name: 'Tailwind CSS 4', note: 'Power Fitness, Admin Dashboard, this portfolio' },
    { name: 'JavaScript (ES6+)', note: 'Velora storefront, Cinema+' },
    { name: 'TanStack Query', note: 'Server state in Power Fitness and VaultShare' },
    { name: 'Redux Toolkit / Context API', note: 'Redux in Power Fitness, Context in Velora' },
    { name: 'React Hook Form + Zod', note: 'Power Fitness forms, Admin Dashboard' },
    { name: 'HTML5 & CSS3', note: 'All projects; Velora uses a plain-CSS design system' },
    { name: 'Web Crypto API & Web Workers', note: 'In-browser AES-256-GCM / RSA-OAEP encryption in VaultShare' }
  ],
  architecture: [
    { name: 'Layered (3-tier) Architecture', note: 'Power Fitness: API / BLL / DAL' },
    { name: 'Onion Architecture', note: 'Velora' },
    { name: 'Repository & Unit of Work', note: 'Both full-stack projects' },
    { name: 'Specification Pattern', note: 'Velora catalog paging and filtering' },
    { name: 'REST API Design & RFC 9457', note: 'Problem Details error responses' },
    { name: 'SOLID & OOP', note: 'Applied across both APIs' }
  ],
  tools: [
    { name: 'JWT & ASP.NET Core Identity', note: 'Rotating refresh tokens, role-based policies' },
    { name: 'Output Caching & Rate Limiting', note: 'Both APIs; cache evicted by tag on admin changes' },
    { name: 'Stripe (test mode)', note: 'Velora Payment Element, verified on the server' },
    { name: 'Playwright, Vitest & k6', note: 'End-to-end, component and load tests' },
    { name: 'Postman & Swagger / OpenAPI', note: 'API docs and testing during development' },
    { name: 'Git & GitHub', note: 'All projects' }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: 'gym-management-system',
    title: 'Power Fitness — Gym Platform',
    category: 'Full-Stack',
    description: 'A full-stack gym platform: public website plus Admin, Trainer and Member portals in English & Arabic (RTL), on a 140+ endpoint ASP.NET Core 10 API with 600+ integration test cases.',
    longDescription: 'Power Fitness is a full-stack gym management system with an ASP.NET Core 10 Web API and a Next.js 16 (React 19, TypeScript, Tailwind CSS 4) frontend, built to run a real gym day to day. The API has a 3-layer architecture (API / Business Logic / Data Access with Repository + Unit of Work), 140+ REST endpoints and four roles, and is covered by 600+ xUnit integration test cases against a real SQL Server plus Playwright end-to-end tests. It covers the whole membership lifecycle, class booking, QR check-in, member payment requests, live staff notifications, reports and an audit log, in English and Arabic with a full RTL layout. A k6 load test took it from 150 to 1,705 requests per second.',
    techStack: ['ASP.NET Core 10', 'EF Core 10', 'SQL Server', 'SignalR', 'FluentValidation', 'Serilog', 'xUnit', 'k6', 'Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'shadcn/ui', 'TanStack Query'],
    features: [
      'Public website plus Admin, Trainer and Member portals in English and Arabic (RTL); Lighthouse 100 in Accessibility, Best Practices and SEO on the live site.',
      'Memberships: sell, renew, freeze and cancel with partial refund; class booking with capacity, trainer-clash and cancellation-deadline rules; QR check-in.',
      'Members pay by InstaPay, mobile wallet or bank transfer and send a payment request; staff approve it in one step (Paymob-ready gateway abstraction for online cards).',
      'Live staff notifications over SignalR for sign-ups, payment requests and bookings; reports and Excel exports; an audit log of sensitive staff actions.',
      '15-minute JWT access tokens plus rotating, hashed refresh tokens in an HttpOnly cookie with reuse detection; role-based policies, rate limiting and lockout.',
      'k6 load test: 150 → 1,705 requests/s and p95 735 → 57 ms, using covering indexes, output caching and response compression; ready to run several API instances with Redis.'
    ],
    architecture: '3-layer architecture on the backend (ASP.NET Core 10 Web API -> Business Logic Layer -> Data Access Layer with EF Core 10, Generic Repository and Unit of Work) on SQL Server, with SignalR for live notifications. The Next.js 16 App Router frontend proxies the API so the refresh-token cookie stays first-party; TanStack Query for server state, Redux Toolkit for auth/UI state and Tailwind CSS 4 + shadcn/ui.',
    challenges: 'Enforcing business rules (class capacity, trainer clashes, membership freeze/renew/refund limits) correctly under concurrent use, keeping sessions secure, and staying fast with thousands of members.',
    solutions: 'Business rules live in the service layer and return a Result<T> with 60+ machine-readable error codes as Problem Details; Unit of Work transactions and RowVersion concurrency keep data consistent; rotating refresh tokens with reuse detection protect sessions; measured with k6 and fixed the slow queries with covering indexes and caching.',
    githubUrl: 'https://github.com/Fady519/GymManagementSystem',
    liveUrl: 'https://power-fitness-gym.vercel.app',
    demoCredentials: [
      { role: 'Administrator', username: 'admin@demo.gym', password: 'Demo@Gym2026' },
      { role: 'Trainer', username: 'trainer@demo.gym', password: 'Demo@Gym2026' },
      { role: 'Member', username: 'member@demo.gym', password: 'Demo@Gym2026' }
    ]
  },
  {
    id: 'e-commerce-fullstack',
    title: 'Velora — Online Store',
    category: 'Full-Stack',
    description: 'A full-stack online store: an Onion Architecture ASP.NET Core 10 API and a React 19 storefront with 149 products, guest cart, discount codes, verified-buyer reviews, Stripe or cash on delivery, and an admin console.',
    longDescription: 'Velora is a full-stack e-commerce platform: an ASP.NET Core 10 Web API (Onion Architecture with Domain, Persistence, Services and Presentation layers, EF Core 10, SQL Server) and a React 19 + Vite storefront with a light / dark design system. It has 149 products in 12 categories with prices in EGP, a guest cart that merges into the account on sign-in, discount codes, reviews only from customers who received the product, and checkout with cash on delivery or card through Stripe’s Payment Element (test mode). Stock and coupon limits are reserved atomically, so nothing is oversold, and the admin console covers revenue, products, orders, customers and discount codes. It started as a backend-only Web API and grew into this full-stack product.',
    techStack: ['ASP.NET Core 10 Web API', 'C#', 'EF Core 10', 'SQL Server', 'Identity + JWT', 'Output Caching', 'Stripe (test mode)', 'Serilog', 'React 19', 'Vite', 'Vitest', 'Playwright', 'k6'],
    features: [
      '149 products in 12 categories with infinite scroll, filters, search and sorting; prices in EGP and light / dark themes.',
      'Guest cart and wishlist that move into the account on sign-in; prices and totals always come from the server.',
      'Discount codes with a minimum order, end date and usage limit, and reviews only from customers whose order was delivered.',
      'Checkout with cash on delivery or Stripe’s Payment Element (test mode); the server checks the payment with Stripe, and a signed webhook backs it up.',
      'Stock and coupon uses reserved with atomic SQL updates inside the order transaction, so the last item can’t be sold twice.',
      'Every endpoint private unless marked public (checked by a test), rate limiting, security headers, tag-evicted output caching, health checks and Serilog logging.',
      'Admin console: revenue and 7-day sales, top sellers, low-stock alerts, products, categories, brands, orders, customers and discount codes.'
    ],
    architecture: 'Onion Architecture on the backend (Domain, Persistence, Services, Presentation, Web host) with Generic Repository, Unit of Work and Specification patterns, Result-based errors as RFC 9457 Problem Details, and xUnit integration tests on a real SQL Server. React 19 frontend with Context API (auth, cart, theme), a typed API client and a plain-CSS design system.',
    challenges: 'Keeping orders correct when many people buy at once (the last item, a limited coupon), never trusting prices or payment results from the browser, and keeping cached catalog data fresh.',
    solutions: 'Stock and coupon uses are taken with conditional UPDATEs (… WHERE Stock >= quantity) inside the order transaction and return 409 when they fail; totals are computed on the server and the API asks Stripe for the payment status before marking an order paid; the catalog cache is evicted by tag whenever an admin changes a product.',
    githubUrl: 'https://github.com/Fady519/Ecommerce-FullStack',
    liveUrl: 'https://ecommerce-full-stack-nine.vercel.app'
  },
  {
    id: 'vaultshare',
    title: 'VaultShare — Graduation Project',
    category: 'Frontend',
    description: 'Our CS graduation project: encrypted file sharing where files are encrypted in the browser before upload. I built the React + TypeScript frontend and the in-browser encryption.',
    longDescription: 'VaultShare is our Computer Science graduation project at HTI, built by a team of three: frontend and client-side cryptography (me), backend architecture (ASP.NET Core 10) and application security. Files, file names and notes are encrypted inside the browser tab with AES-256-GCM before upload, and sharing wraps each file key to the recipient’s RSA-4096 public key, so the server only ever stores ciphertext. My part was the whole React 18 + TypeScript + Vite single-page app: the encryption engine on the Web Crypto API with Argon2id in a Web Worker, in-tab previews decrypted in memory, secure share links, the admin dashboard and the design system.',
    techStack: ['React 18', 'TypeScript', 'Vite', 'Web Crypto API', 'Web Workers', 'Argon2id (hash-wasm)', 'TanStack Query', 'Zustand', 'Three.js', 'ASP.NET Core 10 (team)'],
    features: [
      'My role: the full React 18 + TypeScript frontend and the client-side encryption (team of 3: frontend, backend, security).',
      'Every file encrypted in the browser with AES-256-GCM in 4 MiB chunks before upload; sharing wraps the file key to each recipient’s RSA-4096-OAEP public key.',
      'Password key derivation with Argon2id (64 MiB) in a Web Worker, so the UI never freezes, plus a 12-word recovery kit.',
      'In-tab previews decrypted in memory: PDF, images, video, audio, CSV, JSON, code and ZIP archives.',
      'Share links for guests without an account, with expiry and password, where the key stays in the URL fragment and never reaches the server.',
      'Admin dashboard with KPI cards, 14-day activity and storage charts, session revocation and in-browser verification of the SHA-256 audit chain.',
      'Dark / light design system and a lazy-loaded Three.js 3D emblem on the landing page.'
    ],
    architecture: 'React 18 + TypeScript SPA (Vite) organized by feature (auth, vaults, files and previews, sharing, settings, admin), with a typed API client and TanStack Query hooks, Zustand for client state, and a crypto module (Web Crypto AES/RSA, an Argon2id Web Worker and BIP-39 recovery words). The backend is an ASP.NET Core 10 Clean Architecture API built by a teammate.',
    challenges: 'Encrypting and decrypting large files in the browser without freezing the page, and previewing them without ever writing plaintext to disk.',
    solutions: 'Files are processed in 4 MiB chunks and the expensive Argon2id key derivation runs in a Web Worker; previews are decrypted into memory and shown through revocable blob: URLs, and keys are wiped from memory after idle time.',
    githubUrl: 'https://github.com/Fady519/vaultshare-web',
    liveUrl: 'https://vaultshare.runasp.net'
  },
  {
    id: 'advanced-admin-dashboard',
    title: 'Admin Dashboard',
    category: 'Frontend',
    description: 'A frontend admin dashboard with Next.js 16 and TypeScript: KPI cards and charts, a FullCalendar scheduler, team, contacts and invoices pages, a validated form and a dark / light theme that does not flash on load.',
    longDescription: 'A frontend practice project built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. There is no backend: the team, contacts and invoices lists come from the DummyJSON API, the charts use sample data, and the login is a browser-only demo with a route guard in the root layout. The focus was layout, charts, forms, the calendar and theming.',
    techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Recharts', 'FullCalendar', 'React Hook Form', 'Zod', 'Lucide Icons'],
    features: [
      'Overview with KPI cards and a revenue chart that switches between daily, weekly and monthly data.',
      'FullCalendar scheduler (month, week, day): click a date to add an event, drag to move it, click to delete; events are saved in localStorage.',
      'Team, contacts and invoices pages loaded from DummyJSON, with search and filters.',
      'Profile form validated with React Hook Form and a Zod schema.',
      'Dark / light theme applied by an inline script before the first paint, so the wrong theme never flashes.',
      'Browser-only demo login with a route guard, plus a one-click demo account.'
    ],
    architecture: 'Next.js 16 App Router with one folder per page, a shared Sidebar / Topbar shell in the root layout, and small reusable components (StatCard, RecentActivity). Pages fetch from DummyJSON on the client; the theme and calendar events live in localStorage.',
    challenges: 'Avoiding a flash of the wrong theme on first load, and keeping calendar events after a page refresh.',
    solutions: 'An inline script in <head> reads the saved theme and sets the dark class before React hydrates; calendar events are written to localStorage on every change and read back on load.',
    githubUrl: 'https://github.com/Fady519/Dashboard',
    liveUrl: 'https://dashboard-flax-two-20.vercel.app/login',
    demoCredentials: [
      { role: 'Demo account', username: 'admin@admin.com', password: 'admin' }
    ]
  },
  {
    id: 'cinema-streaming',
    title: 'Cinema+ — Movie & TV Discovery',
    category: 'Frontend',
    description: 'A movie and TV discovery app built with React 19 and the TMDB API: trending titles, search, genre browsing, YouTube trailers and a watchlist saved in the browser.',
    longDescription: 'Cinema+ is a React 19 + Vite single-page app that reads movie and TV data from the TMDB REST API with Axios. It has a trending hero, rows for top rated and upcoming titles, genre browsing, multi-search, a details view with the YouTube trailer, and a "My List" watchlist kept in localStorage.',
    techStack: ['React 19', 'Vite', 'React Router 7', 'Tailwind CSS', 'Framer Motion', 'Axios', 'TMDB REST API', 'React YouTube'],
    features: [
      'TMDB REST API through Axios: trending, top rated, upcoming, discover, multi-search, details and videos endpoints.',
      'Trailer playback with react-youtube on the details view.',
      '"My List" watchlist saved in localStorage.',
      'Search and browse grids with shimmer skeletons while results load.',
      'Responsive layouts and Framer Motion animations.',
      'Sign-in page and a route guard that keep the browse pages behind a browser-only login.'
    ],
    architecture: 'Single-page app with React Router 7, Axios calls to TMDB, a ProtectedRoute wrapper for the browse pages and localStorage for the watchlist.',
    challenges: 'The home page makes several TMDB requests, and the layout jumped while they loaded.',
    solutions: 'Shimmer skeletons with the same size as the real cards are shown while each row loads, so the page does not jump when the data arrives.',
    githubUrl: 'https://github.com/Fady519/Cinema-Fady',
    liveUrl: 'https://fady519.github.io/Cinema-Fady/'
  }
];

export const COURSES: Course[] = [
  {
    title: 'Mastering ASP.NET Core: Concepts to Production-Ready APIs',
    provider: 'Metigator (Issam Abdelnabi)',
    location: 'Online',
    duration: '06/2026 – 08/2026',
    description: [
      'Online ASP.NET Core course focused on building and structuring Web APIs.'
    ]
  },
  {
    title: '.NET Core Backend Development Diploma',
    provider: 'Route Academy',
    location: 'Cairo, Egypt',
    duration: '05/2025 – 01/2026',
    description: [
      'C#, OOP and SOLID, then ASP.NET Core MVC and Web API.',
      'Entity Framework Core with SQL Server: data modeling, LINQ queries and migrations.',
      'Layered and Onion Architecture with the Repository and Unit of Work patterns.',
      'Authentication and authorization with ASP.NET Core Identity, JWT and roles.'
    ]
  },
  {
    title: 'Front-End Development Diploma',
    provider: 'Route Academy',
    location: 'Cairo, Egypt',
    duration: '03/2025 – 08/2025',
    description: [
      'HTML5, CSS3, Bootstrap and responsive layouts.',
      'JavaScript (ES6+), the DOM and calling REST APIs.',
      'React fundamentals: components, hooks, routing and state.'
    ]
  },
  {
    title: 'Programming Fundamentals',
    provider: 'Route Academy',
    location: 'Cairo, Egypt',
    duration: '10/2024 – 03/2025',
    description: [
      'Programming basics and problem solving.'
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    degree: 'B.Sc. in Computer Science',
    institution: 'Higher Technological Institute (HTI)',
    location: '10th of Ramadan, Egypt',
    duration: '2023 – Expected Jun 2027'
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'Mastering ASP.NET Core: Concepts to Production-Ready APIs',
    issuer: 'Metigator (Issam Abdelnabi)',
    year: '2026',
    credentialId: 'cert_b645q3rt',
    link: 'https://drive.google.com/file/d/1cqCpkzDO_2e7SiMft16lEgUFPm4OhbbC/view'
  },
  {
    name: '.NET Core Backend Development Diploma',
    issuer: 'Route Academy',
    year: '2026',
    link: 'https://drive.google.com/file/d/1JE8KTPW4HUaUmrLeRGeIp8_TvR3Nm6pL/view'
  },
  {
    name: 'Front-End Development Diploma',
    issuer: 'Route Academy',
    year: '2025',
    link: 'https://drive.google.com/file/d/1r4cn6TfUqXxGSrCflXzY7Y9S_YSVQjPj/view'
  },
  {
    name: 'Programming Fundamentals',
    issuer: 'Route Academy',
    year: '2025'
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Backend Development',
    description: 'REST APIs with ASP.NET Core, EF Core and SQL Server, with authentication, validation and clear error responses.',
    iconName: 'Server',
    features: [
      'ASP.NET Core Web API (.NET 10)',
      'Layered and Onion Architecture',
      'EF Core & SQL Server data modeling',
      'JWT, refresh tokens & ASP.NET Core Identity',
      'Output Caching & rate limiting'
    ]
  },
  {
    title: 'Frontend Development',
    description: 'Responsive React and Next.js interfaces in TypeScript, connected to real APIs, in English and Arabic.',
    iconName: 'Layout',
    features: [
      'Next.js 16 & React 19',
      'TypeScript with generated API types',
      'TanStack Query, Redux Toolkit & Context API',
      'Tailwind CSS 4 & shadcn/ui',
      'English / Arabic (RTL) layouts'
    ]
  },
  {
    title: 'Testing & Code Quality',
    description: 'Tests that run against a real database, and code organized so each layer has one job.',
    iconName: 'Zap',
    features: [
      'xUnit integration tests (600+ cases in Power Fitness)',
      'Playwright end-to-end, Vitest & k6 load tests',
      'Repository, Unit of Work & Specification patterns',
      'SOLID & clean code',
      'RFC 9457 Problem Details errors'
    ]
  }
];

export const STATS = [
  { label: 'Live Projects', value: '5' },
  { label: 'API Endpoints in Power Fitness', value: '140+' },
  { label: 'Integration Test Cases in Power Fitness', value: '600+' },
  { label: 'Courses Completed', value: '4' }
];
