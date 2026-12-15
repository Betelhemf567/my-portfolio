// ============================================================
// PORTFOLIO DATA — Edit this file to personalize your portfolio
// ============================================================

export const personal = {
  name: 'Betelhem Chelebo',
  firstName: 'Betelhem',
  role: 'Software Engineer',
  email: 'b.chelebo@alustudent.com',
  location: 'Ancona, Italy',
  // Put your CV in public/ (e.g. public/Betelhem_Chelebo_CV.pdf) and set the path here to show "Download CV".
  cvUrl: null,
  taglines: [
    'I build software that turns operations into decisions.',
    'I make business rules explicit and measurable.',
    'I put AI where it changes the outcome.',
    'I ship full-stack products, end to end.',
  ],
  bio: `I'm a Software Engineering student at African Leadership University who builds full-stack products for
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

export const skills = [
  { name: 'HTML5', level: 95, category: 'Core', icon: '🔴' },
  { name: 'CSS3', level: 90, category: 'Core', icon: '🔵' },
  { name: 'JavaScript', level: 85, category: 'Core', icon: '🟡' },
  { name: 'React', level: 82, category: 'Frameworks', icon: '⚛️' },
  { name: 'Tailwind CSS', level: 88, category: 'Frameworks', icon: '💨' },
  { name: 'Git', level: 80, category: 'Tools', icon: '🔗' },
  { name: 'GitHub', level: 82, category: 'Tools', icon: '🐙' },
  { name: 'REST APIs', level: 75, category: 'Tools', icon: '🔌' },
  { name: 'Responsive Design', level: 92, category: 'Core', icon: '📱' },
  { name: 'Figma', level: 70, category: 'Tools', icon: '🎨' },
  { name: 'TypeScript', level: 65, category: 'Frameworks', icon: '🔷' },
  { name: 'Next.js', level: 60, category: 'Frameworks', icon: '▲' },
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
    highlight: '40–48% less driving than manual planning in benchmark scenarios',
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
    id: 1,
    title: 'Job Listing Platform',
    description:
      'A full-featured job board where companies can post listings and candidates can filter, save, and apply to roles. Features real-time search, advanced filtering, and a clean two-column layout.',
    tags: ['React', 'Tailwind CSS', 'REST API', 'JavaScript'],
    category: 'Web App',
    liveUrl: 'https://jobboard-demo.vercel.app',
    githubUrl: 'https://github.com/Betelhemf567/job-listing-platform',
    featured: true,
    gradient: 'from-blue-500/20 to-indigo-500/20',
    accentColor: '#6366F1',
    image: null,
  },
  {
    id: 2,
    title: 'Paradise Nursery Store',
    description:
      'An e-commerce storefront for a plant nursery with a shopping cart, product filtering by category, responsive grid layout, and smooth animations throughout the shopping experience.',
    tags: ['React', 'CSS Modules', 'Context API', 'Vite'],
    category: 'E-commerce',
    liveUrl: 'https://paradise-nursery.vercel.app',
    githubUrl: 'https://github.com/Betelhemf567/paradise-nursery',
    featured: true,
    gradient: 'from-green-500/20 to-emerald-500/20',
    accentColor: '#10B981',
    image: null,
  },
  {
    id: 3,
    title: 'Productivity Tracker',
    description:
      'A Pomodoro-style productivity app with task management, time tracking, streak counters, and data visualization. Syncs to localStorage and visualizes weekly progress with charts.',
    tags: ['React', 'Recharts', 'Tailwind CSS', 'localStorage'],
    category: 'Productivity',
    liveUrl: 'https://productivity-tracker.vercel.app',
    githubUrl: 'https://github.com/Betelhemf567/productivity-tracker',
    featured: false,
    gradient: 'from-orange-500/20 to-red-500/20',
    accentColor: '#F59E0B',
    image: null,
  },
  {
    id: 4,
    title: 'Analytics Dashboard',
    description:
      'A responsive admin dashboard with KPI cards, interactive charts, data tables, and a collapsible sidebar. Built with mock data and a dark-first design system.',
    tags: ['React', 'Recharts', 'Tailwind CSS', 'Vite'],
    category: 'Dashboard',
    liveUrl: 'https://analytics-dashboard.vercel.app',
    githubUrl: 'https://github.com/Betelhemf567/dashboard-project',
    featured: false,
    gradient: 'from-purple-500/20 to-pink-500/20',
    accentColor: '#A855F7',
    image: null,
  },
]

export const experience = [
  {
    id: 1,
    type: 'education',
    title: 'BSc Software Engineering',
    company: 'African Leadership University',
    location: null,
    period: 'In progress',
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
