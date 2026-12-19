// ============================================================
// PORTFOLIO DATA — Edit this file to personalize your portfolio
// ============================================================

export const personal = {
  name: 'Betelhem Chelebo',
  firstName: 'Betelhem',
  role: 'Software Engineer',
  email: 'b.chelebo@alustudent.com',
  location: 'Ancona, Italy',
  // CV in public/, generated from cv/cv.html. Set to null to hide the "Download CV" buttons.
  cvUrl: '/Betelhem_Chelebo_CV.pdf',
  // Profile photo in public/. Set to null to show the initial instead.
  photo: '/profile.jpg',
  taglines: [
    'I build software that turns operations into decisions.',
    'I make business rules explicit and measurable.',
    'I put AI where it changes the outcome.',
    'I ship full-stack products, end to end.',
  ],
  bio: `I study Software Engineering at African Leadership University and Digital Economics and Business at
  Università Politecnica delle Marche, and I build full-stack products for
  the decisions businesses make every day: what to build next, what to approve, which route to drive.`,
  bioLong: `I like problems that usually live in spreadsheets, email threads and gut feel.

  My recent work covers an AI feedback-intelligence tool that ranks product opportunities by revenue at risk, a
  policy-driven spend-approval system, and a delivery route optimiser with a driver app. In each one I make the rules
  explicit, measure the outcome and keep people in control. I'm growing from software engineering toward AI product
  management and digital transformation.`,
  socialLinks: {
    github: 'https://github.com/Betelhemf567',
    linkedin: 'https://www.linkedin.com/in/betelhem-feleke-b034a1322',
  },
}

// Grouped by what the skill is for. `usedIn` names the projects on this site that use it,
// so every skill can be backed up with real work.
export const skills = [
  {
    group: 'Languages',
    icon: 'code',
    items: ['Python', 'TypeScript', 'JavaScript', 'Dart', 'SQL', 'HTML & CSS'],
    usedIn: 'Every project on this site',
  },
  {
    group: 'Frontend & Mobile',
    icon: 'layout',
    items: ['React', 'Tailwind CSS', 'Redux Toolkit', 'Flutter', 'Riverpod', 'Leaflet'],
    usedIn: 'Echo, Procura, Routewise, Retain, Ithiox',
  },
  {
    group: 'Backend & APIs',
    icon: 'server',
    items: ['FastAPI', 'Node.js', 'Express', 'Django', 'REST API design', 'Cloud Functions'],
    usedIn: 'Echo, Procura, Routewise, Debo, Retain',
  },
  {
    group: 'Data & AI',
    icon: 'cpu',
    items: ['Claude API', 'scikit-learn', 'pandas', 'NLP', 'Route optimisation', 'Data analytics'],
    usedIn: 'Echo, Routewise, Film Recommendation System',
  },
  {
    group: 'Databases',
    icon: 'database',
    items: ['SQLite', 'SQLAlchemy', 'MongoDB', 'Firebase / Firestore'],
    usedIn: 'Procura, Echo, Retain, Ithiox, Kigali City Services',
  },
  {
    group: 'Product & Delivery',
    icon: 'compass',
    items: ['UX research & design', 'Project management', 'Requirements & workflows', 'Automated testing', 'Git & GitHub', 'Vercel / Render'],
    usedIn: 'Google UX Design and Project Management certificates',
  },
]

// Taken from the Licenses & Certifications section of my LinkedIn profile.
// credentialUrl: null when the issuer provides no public verification link.
export const certifications = [
  {
    id: 'gcp-pm',
    title: 'Google Project Management Professional Certificate',
    issuer: 'Google · Coursera',
    date: 'Jun 2025',
    category: 'Product & Management',
    credentialUrl: 'https://www.credly.com/badges/0929e704-4738-40e2-a46c-965478ab9049',
    color: '#4285F4',
  },
  {
    id: 'g-ux',
    title: 'Google UX Design Professional Certificate',
    issuer: 'Google · Coursera',
    date: 'Jul 2025',
    category: 'Product & Management',
    credentialUrl: 'https://www.credly.com/badges/602b85c6-59bf-420e-9567-0fd7959d5ef1',
    color: '#EA4335',
  },
  {
    id: 'g-da',
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google · Coursera',
    date: 'Jun 2025',
    category: 'Data & Cloud',
    credentialUrl: 'https://www.credly.com/badges/a3c31244-a5c1-485b-a07a-0df570a53cac',
    color: '#34A853',
  },
  {
    id: 'cloud',
    title: 'Cloud Fundamentals',
    issuer: 'LearnKartS · Coursera',
    date: 'Oct 2026',
    category: 'Data & Cloud',
    credentialId: 'LPN9TYH5PYZT',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/LPN9TYH5PYZT',
    color: '#0EA5E9',
  },
  {
    id: 'efset',
    title: 'EF SET English Certificate: 76/100 (C2 Proficient)',
    issuer: 'EF SET',
    date: 'Sep 2026',
    category: 'Languages & Professional',
    credentialUrl: 'https://cert.efset.org/en/Em9jLL',
    color: '#8B5CF6',
  },
  {
    id: 'web-dev',
    title: 'Basic Web Development',
    issuer: 'Brianiacs · African Leadership University',
    date: 'Aug 2025',
    category: 'Software Engineering',
    credentialUrl: null,
    color: '#E8855A',
  },
  {
    id: 'alx-va',
    title: 'ALX Virtual Assistant',
    issuer: 'ALX Rwanda',
    date: 'Sep 2024',
    category: 'Languages & Professional',
    credentialUrl: null,
    color: '#10B981',
  },
]

// liveUrl / githubUrl: leave null until the project is deployed or its repo is public;
// the card then hides that button and shows `availability` instead.
export const projects = [
  {
    id: 101,
    title: 'Echo: Customer Feedback Intelligence',
    description:
      'Turns scattered customer feedback into a ranked list of product opportunities. Each item is analysed for sentiment, urgency, category and theme by Claude, with a built-in local NLP engine as fallback, and every result is labelled with the engine that produced it. Themes are scored by volume, pain, urgency and revenue at risk; roadmap items link back to the customers who asked.',
    highlight: '122 feedback items → 7 ranked themes; the top theme carries $203k of at-risk ARR',
    tags: ['React', 'FastAPI', 'Claude API', 'scikit-learn', 'SQLAlchemy'],
    category: 'AI Product',
    liveUrl: null,
    githubUrl: null,
    availability: 'Demo on request',
    featured: true,
    gradient: 'from-orange-500/20 to-rose-500/20',
    accentColor: '#E8855A',
    image: null,
  },
  {
    id: 102,
    title: 'Procura: Spend Approval & Purchase Orders',
    description:
      'Replaces "can I buy this?" email threads with a policy-driven workflow. A rules engine works out who must approve each request, and in what order, from amount, category, remaining department budget and vendor status. It enforces separation of duties, records an audit trail and issues numbered purchase orders.',
    highlight: 'Approval chain derived from editable policy; reports find the slowest approval step',
    tags: ['React', 'Node.js', 'Express', 'TypeScript', 'SQLite'],
    category: 'Business Workflow',
    liveUrl: null,
    githubUrl: null,
    availability: 'Demo on request',
    featured: true,
    gradient: 'from-blue-500/20 to-indigo-500/20',
    accentColor: '#6366F1',
    image: null,
  },
  {
    id: 103,
    title: 'Routewise: Delivery Route Optimisation',
    description:
      'Plans a day of deliveries for a small fleet. A custom vehicle-routing solver respects vehicle capacity, customer time windows and driver shifts. Drivers follow their route in a mobile web app, customers get a live tracking link, and the dashboard reports distance and CO₂ saved against manual planning.',
    highlight: '35–48% less driving than manual planning in benchmark scenarios',
    tags: ['React', 'FastAPI', 'Leaflet', 'OpenStreetMap', 'Optimisation'],
    category: 'Operations',
    liveUrl: null,
    githubUrl: null,
    availability: 'Demo on request',
    featured: true,
    gradient: 'from-lime-500/20 to-emerald-500/20',
    accentColor: '#10B981',
    image: null,
  },
  {
    id: 104,
    title: 'Ithiox: Ethiopia–Italy Travel Marketplace',
    description:
      'A cross-platform mobile marketplace that connects people travelling between Ethiopia and Italy with people who need an item carried, or bought and carried, on that route. Includes a smart trip feed that matches trips to requests, an eight-stage order flow with disputes, real-time chat, push notifications, identity verification and a separate admin console. Available in English, Amharic and Italian.',
    highlight: 'Matching logic in Dart and TypeScript with parity tests, so a modified app cannot create an invalid order',
    tags: ['Flutter', 'Dart', 'Firebase', 'Riverpod', 'Cloud Functions'],
    category: 'Mobile App',
    liveUrl: null,
    githubUrl: 'https://github.com/Betelhemf567/Ithiox',
    featured: true,
    gradient: 'from-amber-500/20 to-orange-500/20',
    accentColor: '#F59E0B',
    image: null,
  },
  {
    id: 105,
    title: 'Debo: Student Peer-Learning Platform',
    description:
      'A mobile-first, student-only platform where secondary and university students ask questions, answer each other and share study materials, designed for low-bandwidth regions such as Benishangul-Gumuz, Ethiopia. Named after ደቦ, the Ethiopian tradition of collective work. Live and deployed.',
    highlight: 'Live on Render; aligned with SDG 4 (Quality Education)',
    tags: ['Django', 'Python', 'SQLite', 'HTML/CSS'],
    category: 'Web App',
    liveUrl: 'https://debo-tutor-collaboration.onrender.com',
    githubUrl: 'https://github.com/Betelhemf567/Debo_Tutor',
    featured: true,
    gradient: 'from-emerald-500/20 to-teal-500/20',
    accentColor: '#14B8A6',
    image: null,
  },
  {
    id: 106,
    title: 'Retain: Expense & Budget Manager',
    description:
      'A full-stack app for recording expenses, setting a monthly budget and seeing where money goes. Users manage their own expenses and budget; admins manage categories and see platform-wide insights. Search, filtering, sorting and pagination are handled in Redux.',
    highlight: 'Live, with demo accounts and four months of seeded data',
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Redux Toolkit'],
    category: 'Web App',
    liveUrl: 'https://retain-expense-manager-psi.vercel.app',
    githubUrl: 'https://github.com/Betelhemf567/retain-expense-manager',
    featured: true,
    gradient: 'from-sky-500/20 to-blue-500/20',
    accentColor: '#0EA5E9',
    image: null,
  },
  {
    id: 107,
    title: 'Kigali City Services Directory',
    description:
      'A Flutter mobile app that helps residents and visitors find and navigate to public services and places in Kigali: hospitals, police stations, pharmacies, schools, banks, parks and more. Email sign-in with verification, real-time listings and map navigation.',
    highlight: null,
    tags: ['Flutter', 'Firebase', 'Firestore', 'OpenStreetMap'],
    category: 'Mobile App',
    liveUrl: null,
    githubUrl: 'https://github.com/Betelhemf567/kigali-city-services-directory',
    featured: false,
    gradient: 'from-indigo-500/20 to-violet-500/20',
    accentColor: '#6366F1',
    image: null,
  },
  {
    id: 108,
    title: 'FlyForecast',
    description:
      'A web app for weather-based flight planning. It uses WeatherAPI to show current conditions and forecasts, with search by city and a set of popular destinations to explore.',
    highlight: null,
    tags: ['JavaScript', 'HTML', 'CSS', 'WeatherAPI'],
    category: 'Web App',
    liveUrl: null,
    githubUrl: 'https://github.com/Betelhemf567/FlyForecast',
    featured: false,
    gradient: 'from-cyan-500/20 to-sky-500/20',
    accentColor: '#06B6D4',
    image: null,
  },
  {
    id: 109,
    title: 'Film Recommendation System',
    description:
      'A content-based film recommender in Python. It turns film descriptions and metadata into TF-IDF vectors and recommends the films with the highest cosine similarity.',
    highlight: null,
    tags: ['Python', 'scikit-learn', 'pandas', 'Jupyter'],
    category: 'Machine Learning',
    liveUrl: null,
    githubUrl: 'https://github.com/Betelhemf567/film_-Recommendation',
    featured: false,
    gradient: 'from-fuchsia-500/20 to-pink-500/20',
    accentColor: '#D946EF',
    image: null,
  },
]

export const experience = [
  {
    id: 2,
    type: 'education',
    title: 'BSc Digital Economics and Business',
    company: 'Università Politecnica delle Marche',
    location: 'Ancona, Italy',
    period: '2025 – Present',
    duration: 'Student',
    description:
      'Studying how digital technology changes the way businesses create value: economics, management and data, alongside my software engineering degree.',
    highlights: [
      'Business and economics foundations for product decisions',
      'Digital transformation and data-driven management',
      'The business side of the workflow and AI products I build',
    ],
    color: '#6366F1',
  },
  {
    id: 1,
    type: 'education',
    title: 'BSc Software Engineering',
    company: 'African Leadership University',
    location: null,
    period: '2024 – Present',
    duration: 'Student',
    description:
      'Studying software engineering with a focus on building complete products: requirements, data modelling, APIs, user interfaces, testing and deployment.',
    highlights: [
      'Full-stack projects in Python and TypeScript',
      'AI integration with the Claude API',
      'Business workflow and operations systems',
    ],
    color: '#10B981',
  },
]

// Add real testimonials here ({ id, name, role, company, avatar, avatarBg, text }).
// The Testimonials section stays hidden while this list is empty.
export const testimonials = []
