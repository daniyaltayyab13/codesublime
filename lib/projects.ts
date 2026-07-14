export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  year: string;
  services: string[];
  stack: string[];
  accent: "forest" | "blue" | "clay";
  preview: "commerce" | "analytics" | "mobile";
  gallery: ProjectImage[];
  liveUrl?: string;
  storeLabel?: string;
  format?: "desktop" | "mobile";
};

export type ProjectImage = {
  src?: string;
  alt: string;
  caption?: string;
};

export const projects: Project[] = [
  {
    slug: "custom-erp-platform", title: "Custom ERP Platform", category: "Enterprise operations", year: "Web application", format: "desktop",
    summary: "A scalable ERP unifying clients, projects, billing, people, recruitment, and operational reporting in one configurable platform.",
    challenge: "A growing service business was managing client accounts, project billing, employee allocation, outsourced teams, and recruitment across disconnected tools. Leadership lacked a reliable real-time view while teams repeated manual work.",
    solution: "Code Sublime designed a modular ERP with granular role permissions, multi-account client management, automated milestone and hourly billing, project allocation, recruitment workflows, and flexible system configuration. A microservice approach keeps domains independently maintainable and ready to scale.",
    outcome: "The unified platform improved cross-department collaboration, operational visibility, onboarding, and reporting while giving the business a configurable foundation for continued growth.",
    services: ["Product architecture", "Enterprise UX", "Full-stack development"], stack: ["FastAPI", "React", "PostgreSQL", "Microservices"], accent: "blue", preview: "commerce",
    gallery: [{src:"/images/projects/custom-erp/dashboard.webp",alt:"Custom ERP executive operations dashboard",caption:"Executive operations dashboard"}]
  },
  {
    slug: "prism-data-analytics", title: "Prism Data Analytics", category: "Data analytics SaaS", year: "Web application", format: "desktop",
    summary: "A multi-tenant analytics platform for connecting data, automating ETL workflows, and sharing interactive dashboards.",
    challenge: "Technical and business teams needed a secure self-service way to combine scattered data sources, transform information, and make current insights accessible without relying on manual reporting cycles.",
    solution: "The platform connects CSV, Google Sheets, and relational databases; orchestrates reusable Prefect workflows; and delivers dynamic drag-and-drop dashboards. Tenant isolation, SSO, granular roles, public sharing, logs, and scheduled sync support serious team collaboration.",
    outcome: "Automated pipelines reduced reporting effort, while real-time dashboards and controlled sharing helped teams reach decisions faster and give clients clearer access to insight.",
    services: ["SaaS architecture", "Data product UX", "Platform engineering"], stack: ["Django", "React", "Prefect", "PostgreSQL"], accent: "blue", preview: "analytics",
    gallery: [{src:"/images/projects/prism-data/dashboard.webp",alt:"Prism Data analytics executive dashboard",caption:"Live analytics dashboard"}]
  },
  {
    slug: "stayflow-hotel-platform", title: "StayFlow", category: "Hospitality SaaS & PWA", year: "Web application", format: "desktop",
    summary: "A white-label, multi-tenant hotel platform combining daily operations with an installable guest experience.",
    challenge: "Independent hotels needed the capabilities of a modern management system and branded guest app without funding separate products for every property or losing functionality on unreliable connections.",
    solution: "StayFlow gives every hotel an isolated subdomain, CDN-delivered theme, admin workspace, and offline-capable PWA. Teams manage rooms, rates, events, amenities, and requests while guests browse, book, pay, and receive push updates from any device.",
    outcome: "Hotels can launch a branded digital experience quickly, centralize facility operations, and offer guests a smooth app-like booking journey—including in low-connectivity environments.",
    services: ["PWA development", "Multi-tenant SaaS", "Hospitality UX"], stack: ["React", "PWA", "Google Cloud Run", "CDN"], accent: "forest", preview: "commerce",
    gallery: [{src:"/images/projects/stayflow/dashboard.webp",alt:"StayFlow hotel operations dashboard and mobile PWA",caption:"Hotel operations and guest PWA"}]
  },
  {
    slug: "elevate-learning-platform", title: "Elevate LMS", category: "E-learning SaaS", year: "Web application", format: "desktop",
    summary: "A scalable learning platform for organizations to deliver courses, stream video, and understand learner progress.",
    challenge: "Companies and institutions required one flexible system for structured content, team-based access, accessible video learning, quizzes, and meaningful progress reporting across different audiences.",
    solution: "Elevate supports organization-specific course libraries, chapters, quizzes, role and group permissions, multilingual subtitles, and adaptive video. Content stored in GCS is transcoded into multiple resolutions and streamed in chunks for reliable playback on slower connections.",
    outcome: "Organizations gained straightforward course administration and clear learner analytics, while users valued smooth streaming, playback controls, subtitles, and visible progress across devices.",
    services: ["Learning experience", "Video platform", "SaaS engineering"], stack: ["React", "Google Cloud Storage", "Cloud Run", "Adaptive streaming"], accent: "clay", preview: "analytics",
    gallery: [{src:"/images/projects/elevate-lms/dashboard.webp",alt:"Elevate LMS learning administration dashboard",caption:"Learning analytics and course library"}]
  },
  {
    slug: "wellora-health",
    title: "Wellora Health",
    category: "Digital health concept",
    summary: "A patient-centered mobile health concept for discovering doctors, booking care, joining private consultations, and keeping health records organized.",
    challenge: "Patients often navigate separate channels for finding a suitable doctor, scheduling an appointment, attending a consultation, and retrieving prescriptions or reports. That fragmentation creates avoidable friction for both patients and clinics.",
    solution: "Wellora Health explores one continuous patient journey: discover doctors by specialty and availability, book video or in-clinic visits, join a private teleconsultation, follow medication reminders, and access prescriptions, lab reports, and visit summaries.",
    outcome: "The concept demonstrates how a healthcare product can make routine care easier to navigate while keeping privacy, accessibility, and clear clinical handoffs visible throughout the experience.",
    year: "Product concept",
    services: ["Product strategy", "Mobile UX", "Healthcare workflows"],
    stack: ["Flutter", "FastAPI", "PostgreSQL"],
    accent: "forest",
    preview: "mobile",
    gallery: [
      { src: "/images/projects/wellora-health/dashboard.png", alt: "Wellora Health patient dashboard with appointment and medication reminder", caption: "Patient dashboard" },
      { src: "/images/projects/wellora-health/doctor-discovery.png", alt: "Wellora Health doctor discovery and specialty search", caption: "Doctor discovery" },
      { src: "/images/projects/wellora-health/appointment-booking.png", alt: "Wellora Health appointment date and time booking", caption: "Appointment booking" },
      { src: "/images/projects/wellora-health/teleconsultation.png", alt: "Wellora Health private video consultation", caption: "Teleconsultation" },
      { src: "/images/projects/wellora-health/health-records.png", alt: "Wellora Health prescriptions, lab reports, and visit summaries", caption: "Health records" },
    ],
  },
  {
    slug: "jazz-world",
    title: "Jazz World",
    category: "Telecom self-service app",
    summary: "A one-stop Android experience for Jazz and Warid customers to manage accounts, usage, packages, payments, rewards, and support.",
    challenge: "Customers needed a simpler way to handle frequent account tasks across prepaid and postpaid services without moving between different channels.",
    solution: "Jazz World brings balance and usage visibility, package subscriptions, custom bundles, recharge, bill payment, account history, complaints, rewards, and multi-number management into one mobile product.",
    outcome: "The published application gives customers direct access to everyday telecom services, including managing up to five numbers from one account.",
    year: "Published product",
    services: ["Mobile application", "Account self-service", "Payments"],
    stack: ["Android"],
    accent: "clay",
    preview: "mobile",
    liveUrl: "https://play.google.com/store/apps/details?id=com.jazz.jazzworld&hl=en&gl=US",
    storeLabel: "View on Google Play",
    gallery: [
      { src: "/images/projects/jazzworld/portfolio-image-01.webp", alt: "Jazz World balance and usage dashboard", caption: "Balance and usage" },
      { src: "/images/projects/jazzworld/portfolio-image-02.webp", alt: "Jazz World mobile package subscription screen", caption: "Package subscription" },
      { src: "/images/projects/jazzworld/portfolio-image-03.webp", alt: "Jazz World custom mobile bundle builder", caption: "Make your own bundle" },
      { src: "/images/projects/jazzworld/portfolio-image-04.webp", alt: "Jazz World recharge and bill payment screen", caption: "Recharge and bill payment" },
      { src: "/images/projects/jazzworld/portfolio-image-05.webp", alt: "Jazz World customer discounts screen", caption: "Customer discounts" },
      { src: "/images/projects/jazzworld/portfolio-image-06.webp", alt: "Jazz World entertainment and music screen", caption: "Entertainment and music" },
      { src: "/images/projects/jazzworld/portfolio-image-07.webp", alt: "Jazz World daily rewards screen", caption: "Daily rewards" },
    ],
  },
  {
    slug: "meezan-mobile-banking",
    title: "Meezan Mobile Banking",
    category: "Mobile banking app",
    summary: "Secure, around-the-clock mobile access to accounts, transfers, bills, cards, donations, and everyday banking services.",
    challenge: "Customers needed quick and convenient access to essential banking tasks while maintaining the security expected from a financial product.",
    solution: "The mobile application combines biometric login, statements, payee and bill management, wallet top-ups, bank transfers, debit-card controls, donations, and service discovery.",
    outcome: "A published Android banking experience that lets customers manage core financial tasks while away from a branch or desktop.",
    year: "Published product",
    services: ["Mobile application", "Digital banking", "Secure transactions"],
    stack: ["Android"],
    accent: "blue",
    preview: "mobile",
    liveUrl: "https://play.google.com/store/apps/details?id=invo8.meezan.mb&hl=en&gl=US",
    storeLabel: "View on Google Play",
    gallery: [
      { src: "/images/projects/mezzan-bank/portfolio-image-12.webp", alt: "Meezan Mobile App biometric login", caption: "Secure login" },
      { src: "/images/projects/mezzan-bank/portfolio-image-13.webp", alt: "Meezan Mobile App account dashboard", caption: "Account access" },
      { src: "/images/projects/mezzan-bank/portfolio-image-14.webp", alt: "Meezan Mobile App interbank transfer screen", caption: "Funds transfer" },
    ],
  },
  {
    slug: "skillr",
    title: "Skillr",
    category: "Expert marketplace app",
    summary: "An iOS marketplace connecting people with freelance professionals through scheduled or instant one-to-one video sessions.",
    challenge: "People looking for personalized help often spend hours piecing together general information instead of speaking directly with someone experienced.",
    solution: "Skillr lets users explore professionals across many categories, choose or instantly match with an expert, schedule a suitable time, and join recorded face-to-face video sessions.",
    outcome: "A published iOS product bringing discovery, booking, live consultation, and saved sessions together in one focused learning experience.",
    year: "Published product",
    services: ["Mobile application", "Expert marketplace", "Live video"],
    stack: ["iOS"],
    accent: "clay",
    preview: "mobile",
    liveUrl: "https://apps.apple.com/us/app/skillr-learn-from-an-expert/id1574736206",
    storeLabel: "View on the App Store",
    gallery: [
      { src: "/images/projects/skillr/portfolio-image-08.webp", alt: "Skillr expert discovery experience", caption: "Explore skills" },
      { src: "/images/projects/skillr/portfolio-image-09.webp", alt: "Skillr one-to-one live consultation", caption: "Live feedback" },
      { src: "/images/projects/skillr/portfolio-image-10.webp", alt: "Skillr experts grouped by category", caption: "Expert discovery" },
      { src: "/images/projects/skillr/portfolio-image-11.webp", alt: "Skillr face-to-face video learning", caption: "Video sessions" },
    ],
  },
  {
    slug: "xp-eats",
    title: "XP Eats",
    category: "Food and grocery delivery app",
    summary: "A customer-side Android application for ordering meals, groceries, and pharmacy items for delivery.",
    challenge: "Customers needed a straightforward way to discover local restaurants and stores, place everyday orders, and receive them at their doorstep.",
    solution: "I worked as an Android application developer, implementing the customer-side ordering experience with updated Android libraries, Jetpack components, and MVVM architecture.",
    outcome: "The application supports restaurant and grocery ordering, contactless delivery flows, and a referral model that rewards customers for sharing the product.",
    year: "Published product",
    services: ["Android development", "Customer ordering", "Delivery tracking"],
    stack: ["Android", "Jetpack", "MVVM"],
    accent: "forest",
    preview: "mobile",
    liveUrl: "https://play.google.com/store/apps/details?id=com.xpeats&hl=en&gl=US",
    storeLabel: "View on Google Play",
    gallery: [
      { src: "/images/projects/xp-eats/portfolio-image-19.webp", alt: "XP Eats delivery tracking experience", caption: "Delivery tracking" },
      { src: "/images/projects/xp-eats/portfolio-image-20.webp", alt: "XP Eats restaurant and grocery discovery", caption: "Restaurant discovery" },
      { src: "/images/projects/xp-eats/portfolio-image-21.webp", alt: "XP Eats contactless delivery review screen", caption: "Contactless delivery" },
      { src: "/images/projects/xp-eats/portfolio-image-22.webp", alt: "XP Eats food and grocery shopping app", caption: "Customer application" },
    ],
  },
  {
    slug: "xp-driver",
    title: "XP Driver",
    category: "Delivery driver app",
    summary: "A driver-side Android application for accepting food and grocery orders and managing doorstep deliveries.",
    challenge: "Delivery drivers needed a focused operational tool for receiving orders, accepting work, following delivery details, and completing customer drop-offs.",
    solution: "I worked as an Android application developer, implementing the driver-side workflow with updated Android libraries, Jetpack components, and MVVM architecture.",
    outcome: "The companion application gives drivers a direct path from incoming order acceptance through navigation and delivery completion.",
    year: "Published product",
    services: ["Android development", "Driver workflow", "Order delivery"],
    stack: ["Android", "Jetpack", "MVVM"],
    accent: "blue",
    preview: "mobile",
    liveUrl: "https://play.google.com/store/apps/details?id=com.xpdriver&hl=en&gl=US",
    storeLabel: "View on Google Play",
    gallery: [
      { src: "/images/projects/xp-driver/portfolio-image-18.webp", alt: "XP Driver order acceptance and route screen", caption: "Order acceptance and delivery" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
