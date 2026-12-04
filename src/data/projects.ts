export interface ProjectDetail {
  slug: string;
  title: string;
  category: string;
  description: string;
  overview?: string;
  cover?: {
    src: string;
    alt: string;
    revision?: string;
  };
  scope: string;
  scopeLabel?: string;
  timeline?: string;
  sectionLabel: string;
  sectionHeading: string;
  highlights: string[];
  note?: string;
  technologies: string[];
  links: { label: string; url: string }[];
}

export const projects: ProjectDetail[] = [
  {
    "slug": "rivora-smart-villa",
    "title": "RIVORA — Smart Villa",
    "category": "Academic Team Project",
    "description": "An ESP32-powered smart villa miniature integrating wireless control, automated lighting, ventilation, and motorized mechanisms into a functional architectural model.",
    "overview": "RIVORA is a two-story smart villa miniature that demonstrates the integration of embedded electronics, wireless communication, smart-home automation, and physical model construction. The system uses an ESP32 to coordinate lighting, ventilation, sliding mechanisms, and an OLED display through mobile commands.",
    "cover": {
      "src": "/images/projects/rivora-smart-villa/cover.png",
      "alt": "RIVORA Smart Villa project cover",
      "revision": "5f2eaab8a274"
    },
    "scope": "Embedded Systems & IoT",
    "scopeLabel": "Category",
    "sectionLabel": "Project overview",
    "sectionHeading": "Smart home automation in a miniature architectural model.",
    "highlights": [
      "Wireless mobile control",
      "Automated interior and exterior lighting",
      "Servo-controlled sliding door and window mechanism",
      "Miniature ventilation system",
      "OLED display functioning as a miniature smart television",
      "Custom electronic controller board",
      "MOSFET-based switching circuits",
      "Physical architectural model integration"
    ],
    "note": "Developed collaboratively as an academic team project integrating embedded electronics with a physical architectural model.",
    "technologies": [
      "ESP32",
      "Embedded Systems",
      "IoT",
      "Servo Motors",
      "MOSFETs",
      "OLED Display",
      "LED Lighting",
      "DC Buck Converter",
      "Circuit Design"
    ],
    "links": [
      {
        "label": "GitHub Repository ↗",
        "url": "https://github.com/m4cren/rivora-smart-villa"
      }
    ]
  },
  {
    "slug": "automatic-weight-sorting-system",
    "title": "Automatic Weight Sorting System",
    "category": "Academic Embedded Systems Project",
    "description": "An ESP32-based automated food package sorting prototype that measures package weight, classifies products against configurable weight thresholds, and controls a mechanical sorting mechanism.",
    "overview": "The system demonstrates small-scale industrial automation for food packaging applications. It integrates a load cell, motorized conveyor, embedded controller, OLED control interface, and servo-based sorting mechanism. Packages are measured and classified as underweight, accepted, or overweight based on a configurable target weight and tolerance.",
    "cover": {
      "src": "/images/projects/automatic-weight-sorting-system/cover.png",
      "alt": "Automatic Weight Sorting System project cover",
      "revision": "3978746302d9"
    },
    "scope": "Embedded Systems & Industrial Automation",
    "scopeLabel": "Category",
    "sectionLabel": "Project overview",
    "sectionHeading": "Automated package classification through weight-based sensing.",
    "highlights": [
      "Automated weight measurement",
      "Load-cell calibration and automatic tare",
      "Configurable target weight and tolerance",
      "Underweight, accepted, and overweight classification",
      "Motorized conveyor system",
      "Servo-controlled sorting mechanism",
      "OLED control interface",
      "Joystick-based configuration",
      "Dedicated start and stop controls"
    ],
    "note": "Developed as an academic embedded-systems prototype for small-scale food-package sorting.",
    "technologies": [
      "ESP32",
      "C++",
      "Arduino",
      "HX711",
      "Load Cell",
      "SH1106 OLED",
      "TB6612FNG Motor Driver",
      "Servo Motors",
      "Embedded Systems",
      "Industrial Automation"
    ],
    "links": [
      {
        "label": "GitHub Repository ↗",
        "url": "https://github.com/m4cren/Automatic-Weight-Sorting-System"
      }
    ]
  },
  {
    "slug": "erythro-sensor",
    "title": "Erythro Sensor",
    "category": "Commissioned Academic Project",
    "description": "A commissioned web application developed to support a student research project through structured data collection and a guided multi-step form.",
    "cover": {
      "src": "/images/projects/erythro-sensor/cover.png",
      "alt": "Erythro Sensor project cover",
      "revision": "026bd97ab68f"
    },
    "scope": "Commissioned software development",
    "timeline": "Client project",
    "sectionLabel": "Project overview",
    "sectionHeading": "What it does.",
    "highlights": [
      "Developed the requested web application for a student client.",
      "Structured data collection through a guided multi-step form.",
      "Public source repository and deployed web application are available.",
      "The physical medical sensor and its hardware were outside the commissioned software scope."
    ],
    "note": "This portfolio entry documents the commissioned software application and its verified public interfaces.",
    "technologies": [
      "Next.js",
      "TypeScript",
      "CSS"
    ],
    "links": [
      {
        "label": "GitHub Repository ↗",
        "url": "https://github.com/m4cren/erythro-sensor"
      },
      {
        "label": "Live Website ↗",
        "url": "https://erythro-sensor.vercel.app/"
      }
    ]
  },
  {
    "slug": "equity-os",
    "title": "Equity OS",
    "category": "Personal project",
    "description": "A desktop financial-management and trading-journal application.",
    "cover": {
      "src": "/images/projects/equity-os/cover.png",
      "alt": "Equity OS project cover"
    },
    "scope": "Desktop application development",
    "timeline": "February – June 2026",
    "sectionLabel": "Project overview",
    "sectionHeading": "What it does.",
    "highlights": [
      "Account, budget and expense tracking",
      "Investment and net worth tracking",
      "Financial trends and trading journal"
    ],
    "technologies": [
      "Electron",
      "Next.js",
      "React",
      "TypeScript",
      "Firebase",
      "Redux Toolkit",
      "Recharts"
    ],
    "links": []
  },
  {
    "slug": "whos-that-bio",
    "title": "Who’s That Bio",
    "category": "Personal project",
    "description": "A real-time quiz application inspired by Who’s That Pokémon?",
    "cover": {
      "src": "/images/projects/whos-that-bio/cover.png",
      "alt": "Who’s That Bio project cover"
    },
    "scope": "Interactive application development",
    "timeline": "July 2025",
    "sectionLabel": "Project overview",
    "sectionHeading": "What it does.",
    "highlights": [
      "Live database updates",
      "Real-time event handling",
      "Quiz application interface"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "DaisyUI",
      "React Query",
      "Firebase Firestore"
    ],
    "links": []
  },
  {
    "slug": "issue-tracker",
    "title": "Issue Tracker",
    "category": "Course project",
    "description": "An issue-management application with authenticated workflows.",
    "cover": {
      "src": "/images/projects/issue-tracker/cover.png",
      "alt": "Issue Tracker project cover"
    },
    "scope": "Web application development",
    "timeline": "June 2025",
    "sectionLabel": "Project overview",
    "sectionHeading": "What it does.",
    "highlights": [
      "Authentication, filtering and pagination",
      "Infinite scrolling and dynamic routing",
      "Form validation"
    ],
    "technologies": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "MySQL",
      "NextAuth",
      "Zod",
      "React Query",
      "React Hook Form"
    ],
    "links": []
  },
  {
    "slug": "game-hub",
    "title": "Game Hub",
    "category": "Course project",
    "description": "A responsive video-game discovery platform.",
    "cover": {
      "src": "/images/projects/game-hub/cover.png",
      "alt": "Game Hub project cover"
    },
    "scope": "Frontend development",
    "timeline": "May 2025",
    "sectionLabel": "Project overview",
    "sectionHeading": "What it does.",
    "highlights": [
      "Game browsing and filtering",
      "Detailed game information",
      "API-driven data handling"
    ],
    "technologies": [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "RAWG API"
    ],
    "links": []
  },
  {
    "slug": "metafeast",
    "title": "Metafeast",
    "category": "Team software design project",
    "description": "An immersive 3D restaurant platform.",
    "cover": {
      "src": "/images/projects/metafeast/cover.png",
      "alt": "Metafeast project cover"
    },
    "scope": "Team project contribution",
    "timeline": "March – May 2025",
    "sectionLabel": "Project overview",
    "sectionHeading": "What it does.",
    "highlights": [
      "Digital menus, table booking and ordering",
      "Payments and administrative management",
      "Immersive 3D web experience"
    ],
    "technologies": [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Three Fiber",
      "Flask",
      "Socket.IO",
      "MySQL",
      "SQLAlchemy",
      "PayMongo",
      "OpenWeatherMap"
    ],
    "links": []
  },
  {
    "slug": "getlean",
    "title": "GetLean",
    "category": "Client project",
    "description": "A responsive fitness-coaching website.",
    "cover": {
      "src": "/images/projects/getlean/cover.png",
      "alt": "GetLean project cover"
    },
    "scope": "Client website development",
    "timeline": "February 2025",
    "sectionLabel": "Project overview",
    "sectionHeading": "What it does.",
    "highlights": [
      "Workout plans and progress-tracking content",
      "Coaching resources",
      "Email integration"
    ],
    "technologies": [
      "React",
      "TypeScript",
      "EmailJS"
    ],
    "links": []
  },
  {
    "slug": "ecare",
    "title": "ECare — Health Information",
    "category": "Academic Team Project",
    "description": "An interactive health information application developed using Java and JavaFX as a first-year Computer Engineering team project.",
    "overview": "ECare is an educational application designed to provide general health-related information through an interactive graphical user interface. The project introduced us to object-oriented programming, event-driven programming, graphical interface development, and collaborative software development.",
    "cover": {
      "src": "/images/projects/ecare/cover.png",
      "alt": "ECare Health Information logo",
      "revision": "5809116e34b0"
    },
    "scope": "Desktop Application Development",
    "scopeLabel": "Category",
    "timeline": "First Year (2023–2024)",
    "sectionLabel": "Project overview",
    "sectionHeading": "What it does.",
    "highlights": [
      "Interactive health information interface",
      "JavaFX graphical user interface",
      "Application navigation and user interaction",
      "Terms and conditions"
    ],
    "technologies": [
      "Java",
      "JavaFX",
      "Object-Oriented Programming",
      "GUI Development"
    ],
    "links": []
  }
];

export const blooPop: ProjectDetail = {
  "slug": "bloo-pop",
  "title": "Bloo Pop",
  "category": "Professional experience · Freelance",
  "description": "Frontend development for a creator-focused social platform.",
  "cover": {
    "src": "/images/projects/bloo-pop/cover.png",
    "alt": "Bloo Pop project cover"
  },
  "scope": "Frontend Developer (Freelance)",
  "timeline": "September 2025 – Present",
  "sectionLabel": "Responsibilities",
  "sectionHeading": "What I work on.",
  "highlights": [
    "Develop responsive features for real-time messaging and media sharing.",
    "Contribute to subscriptions, creator dashboards and settings.",
    "Develop and maintain galleries and activity feeds.",
    "Collaborate remotely on existing application features and debugging."
  ],
  "technologies": [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Redux Toolkit",
    "Supabase",
    "PostgreSQL"
  ],
  "links": []
};
