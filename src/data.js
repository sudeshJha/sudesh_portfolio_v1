export const NAV = ["About", "Skills", "Projects", "Contact"];

// TODO: replace with the URL of your hosted resume PDF
export const RESUME_URL =
  "https://drive.google.com/file/d/12BgAl-6hH8O0Kh8CR30EBZXVDYJXFSi0/view?usp=sharing";

export const LINKS = {
  github: "https://github.com/sudeshJha",
  linkedin: "https://www.linkedin.com/in/sudesh-jha-6392a8287/",
  email: "mailto:sudeshjha2005@gmail.com",
};

export const SKILLS = {
  "Programming Languages": ["Java", "C++", "Python", "JavaScript", "SQL"],
  "Backend Development": [
    "Spring Framework",
    "Spring Boot",
    "J2EE",
    "Servlets",
    "REST APIs",
    "JWT Authentication",
    "Microservices",
    "Redis (Caching)",
  ],
  "Frontend Development": [
    "React",
    "React Router",
    "TanStack Query",
    "Next.js",
    "Tailwind CSS",
    "HTML",
    "CSS",
    "JavaScript",
  ],
  "Tools & Platforms": [
    "AWS (Beginner)",
    "Git",
    "GitHub",
    "Supabase",
    "Firebase",
    "Vercel",
    "Redis",
    "Spring Tool Suite",
    "Postman",
    "MySQL Workbench",
    "Linux",
  ],
};

// Add `github: 'https://...'` and `image: '/images/xyz.png'` to a project to show them.
export const PROJECTS = [
  {
    title: "Nimbus",
    badge: "Ongoing",
    featured: true,
    initials: "N",
    desc: "A full-stack bus ticket booking platform with separate passenger, operator, and admin functionalities.",
    features: [
      "Route, bus, schedule, and seat-layout management",
      "Role-based dashboards",
      "REST APIs for operator and admin workflows",
      "Booking-aware route management",
    ],
    tech: [
      "React",
      "Tailwind CSS",
      "TanStack Query",
      "React Router",
      "Spring Boot",
      "Spring Data JPA",
      "MySQL",
      "REST APIs",
      "JWT Authentication",
      "Redis",
    ],
  },
  {
    title: "The Wild Oasis",
    initials: "WO",
    desc: "A full-stack hotel/cabin management application.",
    features: [
      "User authentication and authorization",
      "Cabin reservation management",
      "Check-in/check-out functionality",
      "Booking details and status management",
    ],
    tech: ["React", "Supabase", "React Query", "Styled Components"],
    demo: "https://wild-oasis-project-xi.vercel.app/",
  },
  {
    title: "Otaku List",
    initials: "OL",
    desc: "A responsive anime discovery application using the Jikan API.",
    features: [
      "Search and browse anime",
      "Organize favorite anime",
      "View genres, ratings, characters, and synopsis",
    ],
    tech: ["React", "JavaScript", "Jikan API"],
    demo: "https://otakulist-henna.vercel.app/",
  },
  {
    title: "Hand Gesture Recognition",
    initials: "✋",
    desc: "A browser-based app that recognizes hand gestures through the webcam in real time.",
    features: [
      "Live webcam input in the browser",
      "Real-time hand gesture detection",
      "Machine learning model built with TensorFlow",
    ],
    tech: [
      "React",
      "Python",
      "TensorFlow",
      "JavaScript",
      "Webcam API",
      "Computer Vision",
    ],
    demo: "https://hand-gesture-detection-gilt.vercel.app/",
  },
  {
    title: "Java Quiz App",
    initials: "JQ",
    desc: "An interactive quiz application for testing core Java knowledge.",
    features: [
      "Multiple-choice Java questions",
      "Instant answer feedback",
      "Score tracking through the quiz",
    ],
    tech: ["React", "JavaScript", "CSS"],
    demo: "https://java-quiz-app-rho.vercel.app/",
  },
  {
    title: "Mapty",
    initials: "M",
    desc: "A map-based workout tracker for logging running and cycling activities by location.",
    features: [
      "Log workouts by clicking on the map",
      "Running and cycling with type-specific fields",
      "Distance, duration, cadence, and elevation gain",
    ],
    tech: ["JavaScript", "Leaflet", "Geolocation API", "HTML", "CSS"],
    demo: "https://mapty-one-murex.vercel.app/",
  },
  {
    title: "Travel List",
    initials: "TL",
    desc: "A simple packing list app that helps plan what to bring on a trip.",
    features: [
      "Add and remove items",
      "Mark items as packed",
      "Summary of packing progress",
    ],
    tech: ["React", "JavaScript", "CSS"],
    demo: "https://travel-list-rct.vercel.app/",
  },
  {
    title: "Bankist",
    initials: "B",
    desc: "A banking dashboard that simulates account activity with transfers, loans, and account management.",
    features: [
      "Login with user and PIN",
      "Transfer money, request loans, close account",
      "Movements list with sorting and balance summary",
      "Auto logout timer",
    ],
    tech: ["JavaScript", "HTML", "CSS"],
    demo: "https://bankist-application-phi.vercel.app/",
  },
];
