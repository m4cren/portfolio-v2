export interface ProjectDetail {
  slug: string;
  title: string;
  category: string;
  description: string;
  overview?: string;
  cover?: {
    src: string;
    alt: string;
    width: number;
    height: number;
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
  thumbnail?: ProjectThumbnailConfig;
  gallery?: readonly ProjectMediaImage[];
  galleryPresentation?: {
    label: string;
    heading: string;
    description: string;
  };
}

export interface ProjectMediaImage {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
}

export interface ProjectThumbnailLayer extends ProjectMediaImage {
  layerClassName: string;
  sizes?: string;
}

export interface ProjectThumbnailConfig {
  variant: "bloo-pop" | "equity-os" | "metafeast" | "getlean" | "game-hub" | "automatic-weight-sorting-system" | "rivora-smart-villa" | "whos-that-bio";
  images: readonly ProjectThumbnailLayer[];
}

const blooPopMedia = {
  logo: {
    src: "/images/projects/bloo-pop/logo.png",
    alt: "Bloo Pop logo",
    title: "Bloo Pop logo",
    width: 1920,
    height: 1080,
  },
} as const satisfies Record<string, ProjectMediaImage>;

const equityOsMedia = {
  equityDashboard: {
    src: "/images/projects/equity-os/equity-dashboard.jpg",
    alt: "Equity OS equity dashboard with account summary and performance chart",
    title: "Equity dashboard",
    width: 1920,
    height: 1080,
  },
  tradeLog: {
    src: "/images/projects/equity-os/trade-log-calendar.jpg",
    alt: "Equity OS trade log calendar with weekly and monthly summaries",
    title: "Trade log calendar",
    width: 1920,
    height: 1080,
  },
  financeTracker: {
    src: "/images/projects/equity-os/finance-tracker.jpg",
    alt: "Equity OS finance tracker dashboard with budget categories",
    title: "Finance tracker",
    width: 1920,
    height: 1080,
  },
  productivityDashboard: {
    src: "/images/projects/equity-os/productivity-dashboard.jpg",
    alt: "Equity OS productivity dashboard with clock, tasks, and calendar",
    title: "Productivity dashboard",
    width: 1920,
    height: 1080,
  },
  profileSettings: {
    src: "/images/projects/equity-os/profile-settings.jpg",
    alt: "Equity OS profile settings interface",
    title: "Profile settings",
    width: 1920,
    height: 1080,
  },
} as const satisfies Record<string, ProjectMediaImage>;

const metafeastMedia = {
  restaurant: {
    src: "/images/projects/metafeast/restaurant-interface.jpg",
    alt: "Metafeast 3D restaurant interface with pending order controls",
    title: "3D restaurant interface",
    width: 1909,
    height: 981,
  },
  tableConfirmation: {
    src: "/images/projects/metafeast/table-confirmation.jpg",
    alt: "Metafeast mobile table confirmation interface",
    title: "Table confirmation",
    width: 398,
    height: 860,
  },
  orderManagement: {
    src: "/images/projects/metafeast/order-management.jpg",
    alt: "Metafeast order management interface showing an active order",
    title: "Order management",
    width: 1908,
    height: 978,
  },
  adminAuthentication: {
    src: "/images/projects/metafeast/admin-authentication.jpg",
    alt: "Metafeast administrator authentication interface",
    title: "Administrator authentication",
    width: 1905,
    height: 979,
  },
} as const satisfies Record<string, ProjectMediaImage>;

const getLeanMedia = {
  homepage: {
    src: "/images/projects/getlean/homepage.jpg",
    alt: "GetLean fitness coaching homepage",
    title: "Homepage",
    width: 916,
    height: 1217,
  },
  aboutPage: {
    src: "/images/projects/getlean/about-page.jpg",
    alt: "GetLean fitness coaching about page",
    title: "About page",
    width: 912,
    height: 1218,
  },
} as const satisfies Record<string, ProjectMediaImage>;

const gameHubMedia = {
  discovery: {
    src: "/images/projects/game-hub/game-discovery.jpg",
    alt: "Game Hub discovery interface with genre filters and game cards",
    title: "Game discovery interface",
    width: 798,
    height: 1202,
  },
} as const satisfies Record<string, ProjectMediaImage>;

const rivoraMedia = {
  villa: {
    src: "/images/projects/rivora-smart-villa/villa-cutout.png",
    alt: "Background-removed presentation of the RIVORA miniature villa and landscaping",
    title: "Villa model — edited cutout",
    width: 1122,
    height: 1402,
  },
  garden: {
    src: "/images/projects/rivora-smart-villa/garden-cutout.png",
    alt: "Background-removed presentation of the miniature garden, lamp and pond",
    title: "Garden details — edited cutout",
    width: 1122,
    height: 1402,
  },
  render: {
    src: "/images/projects/rivora-smart-villa/cover.png",
    alt: "Original RIVORA Smart Villa project render",
    title: "Original project render",
    width: 1086,
    height: 1448,
  },
  projectBoard: {
    src: "/images/projects/rivora-smart-villa/project-board.png",
    alt: "RIVORA Smart Villa project board showing the physical model, floor plans, controller board, objectives, and hardware components",
    title: "Project design and hardware board",
    width: 1536,
    height: 2048,
  },
} as const satisfies Record<string, ProjectMediaImage>;

const automaticWeightMedia = {
  render: {
    src: "/images/projects/automatic-weight-sorting-system/cover.png",
    alt: "Automatic Weight Sorting System prototype render",
    title: "Project render",
    width: 1611,
    height: 976,
  },
  cadOverview: {
    src: "/images/projects/automatic-weight-sorting-system/cad-system-overview.png",
    alt: "Front three-quarter CAD view of the Automatic Weight Sorting System assembly",
    title: "Front assembly CAD view",
    width: 1353,
    height: 891,
  },
  cadDetail: {
    src: "/images/projects/automatic-weight-sorting-system/cad-sorting-mechanism.png",
    alt: "Rear three-quarter CAD view of the Automatic Weight Sorting System assembly",
    title: "Rear assembly CAD view",
    width: 1327,
    height: 858,
  },
  pcbLayout: {
    src: "/images/projects/automatic-weight-sorting-system/pcb-layout.png",
    alt: "Printed circuit board trace layout for the Automatic Weight Sorting System",
    title: "PCB trace layout",
    width: 523,
    height: 381,
  },
  certificate: {
    src: "/images/projects/automatic-weight-sorting-system/best-hardware-design-certificate.png",
    alt: "Best Hardware Design certificate awarded to the Automatic Weight Sorting System project team",
    title: "Best Hardware Design certificate",
    width: 1448,
    height: 1086,
  },
} as const satisfies Record<string, ProjectMediaImage>;

const projectOrder = [
  "equity-os",
  "metafeast",
  "getlean",
  "game-hub",
  "erythro-sensor",
  "whos-that-bio",
  "rivora-smart-villa",
  "automatic-weight-sorting-system",
] as const;

const projectCatalog = [
  {
    "slug": "rivora-smart-villa",
    "title": "RIVORA — Smart Villa",
    "category": "Academic Team Project",
    "description": "An ESP32-powered smart villa miniature integrating wireless control, automated lighting, ventilation, and motorized mechanisms into a functional architectural model.",
    "overview": "RIVORA is a two-story smart villa miniature that demonstrates the integration of embedded electronics, wireless communication, smart-home automation, and physical model construction. The system uses an ESP32 to coordinate lighting, ventilation, sliding mechanisms, and an OLED display through mobile commands.",
    "cover": {
      "src": rivoraMedia.villa.src,
      "alt": rivoraMedia.villa.alt,
      "width": rivoraMedia.villa.width,
      "height": rivoraMedia.villa.height
    },
    "thumbnail": {
      "variant": "rivora-smart-villa",
      "images": [
        { ...rivoraMedia.villa, "layerClassName": "project-thumbnail-cover-tile" },
        { ...rivoraMedia.garden, "layerClassName": "project-thumbnail-cover-tile" },
        { ...rivoraMedia.render, "layerClassName": "project-thumbnail-cover-tile" }
      ]
    },
    "gallery": [rivoraMedia.villa, rivoraMedia.garden, rivoraMedia.render, rivoraMedia.projectBoard],
    "galleryPresentation": {
      "label": "Project documentation",
      "heading": "Villa model and hardware overview.",
      "description": "Background-removed presentation images, the original project render, and the project board documenting the physical model, floor plans, controller board, objectives, and integrated hardware. Select an image to view it at full resolution."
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
        "label": "GitHub Repository",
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
      "width": 1611,
      "height": 976,
      "alt": "Automatic Weight Sorting System project cover",
      "revision": "3978746302d9"
    },
    "thumbnail": {
      "variant": "automatic-weight-sorting-system",
      "images": [
        { ...automaticWeightMedia.render, "layerClassName": "automatic-thumbnail-render" },
        { ...automaticWeightMedia.certificate, "layerClassName": "automatic-thumbnail-award" },
        { ...automaticWeightMedia.pcbLayout, "layerClassName": "automatic-thumbnail-pcb" }
      ]
    },
    "gallery": [
      automaticWeightMedia.cadOverview,
      automaticWeightMedia.cadDetail,
      automaticWeightMedia.pcbLayout,
      automaticWeightMedia.certificate
    ],
    "galleryPresentation": {
      "label": "Design documentation & recognition",
      "heading": "Hardware design evidence.",
      "description": "CAD assembly views of the sorting prototype, its PCB layout, and the project team’s Best Hardware Design recognition. Select an image to view it at full resolution."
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
      "Dedicated start and stop controls",
      "Best Hardware Design recognition at the Robotic Solutions for Food Industry Resilience Gaps Project Exhibit"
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
        "label": "GitHub Repository",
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
      "width": 1774,
      "height": 887,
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
        "label": "GitHub Repository",
        "url": "https://github.com/m4cren/erythro-sensor"
      },
      {
        "label": "Live Website",
        "url": "https://erythro-sensor.vercel.app/"
      }
    ]
  },
  {
    "slug": "equity-os",
    "title": "Equity OS",
    "category": "Personal project",
    "description": "A desktop financial-management and trading-journal application.",
    "thumbnail": {
      "variant": "equity-os",
      "images": [
        { ...equityOsMedia.financeTracker, "layerClassName": "equity-thumbnail-finance" },
        { ...equityOsMedia.equityDashboard, "layerClassName": "equity-thumbnail-dashboard" },
        { ...equityOsMedia.tradeLog, "layerClassName": "equity-thumbnail-trade-log" },
        { ...equityOsMedia.productivityDashboard, "layerClassName": "equity-thumbnail-productivity" }
      ]
    },
    "gallery": [
      equityOsMedia.financeTracker,
      equityOsMedia.equityDashboard,
      equityOsMedia.tradeLog,
      equityOsMedia.productivityDashboard,
      equityOsMedia.profileSettings
    ],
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
    "thumbnail": {
      "variant": "whos-that-bio",
      "images": [
        { "src": "/images/projects/whos-that-bio/desktop-interface.png", "alt": "Who’s That Bio desktop quiz interface", "title": "Desktop quiz interface", "width": 669, "height": 382, "layerClassName": "bio-thumbnail-desktop" },
        { "src": "/images/projects/whos-that-bio/mobile-interface.png", "alt": "Who’s That Bio mobile team readiness interface", "title": "Mobile quiz interface", "width": 442, "height": 860, "layerClassName": "project-thumbnail-cover-tile" }
      ]
    },
    "gallery": [
      { "src": "/images/projects/whos-that-bio/desktop-interface.png", "alt": "Who’s That Bio desktop quiz interface", "title": "Desktop quiz interface", "width": 669, "height": 382 },
      { "src": "/images/projects/whos-that-bio/mobile-interface.png", "alt": "Who’s That Bio mobile team readiness interface", "title": "Mobile quiz interface", "width": 442, "height": 860 }
    ],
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
    "slug": "game-hub",
    "title": "Game Hub",
    "category": "Course project",
    "description": "A responsive video-game discovery platform.",
    "thumbnail": {
      "variant": "game-hub",
      "images": [
        { ...gameHubMedia.discovery, "layerClassName": "gamehub-thumbnail-discovery" }
      ]
    },
    "gallery": [gameHubMedia.discovery],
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
    "thumbnail": {
      "variant": "metafeast",
      "images": [
        { ...metafeastMedia.restaurant, "layerClassName": "metafeast-thumbnail-restaurant" },
        { ...metafeastMedia.tableConfirmation, "layerClassName": "metafeast-thumbnail-table" },
        { ...metafeastMedia.orderManagement, "layerClassName": "metafeast-thumbnail-orders" }
      ]
    },
    "gallery": [
      metafeastMedia.restaurant,
      metafeastMedia.tableConfirmation,
      metafeastMedia.orderManagement,
      metafeastMedia.adminAuthentication
    ],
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
    "thumbnail": {
      "variant": "getlean",
      "images": [
        { ...getLeanMedia.homepage, "layerClassName": "getlean-thumbnail-home" },
        { ...getLeanMedia.aboutPage, "layerClassName": "getlean-thumbnail-about" }
      ]
    },
    "gallery": [getLeanMedia.homepage, getLeanMedia.aboutPage],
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
  }
] satisfies ProjectDetail[];

export const projects: ProjectDetail[] = projectOrder.map(slug => {
  const project = projectCatalog.find(item => item.slug === slug);
  if (!project) throw new Error(`Missing project data for ${slug}`);
  return project;
});

export const blooPop: ProjectDetail = {
  "slug": "bloo-pop",
  "title": "Bloo Pop",
  "category": "Professional experience · Freelance",
  "description": "Frontend development for a creator-focused social platform.",
  "cover": { "src": blooPopMedia.logo.src, "alt": blooPopMedia.logo.alt, "width": blooPopMedia.logo.width, "height": blooPopMedia.logo.height },
  "thumbnail": {
    "variant": "bloo-pop",
    "images": [
      { ...blooPopMedia.logo, "layerClassName": "bloopop-thumbnail-logo" }
    ]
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
