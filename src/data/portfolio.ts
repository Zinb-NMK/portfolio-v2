export interface NavLink {
  label: string;
  href: string;
}

export interface AboutHighlight {
  value: string;
  label: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  shortTitle: string;
  issuer: string;
  badgeImage: string;
  badgeAlt: string;
  verifyUrl: string;
  summary: string;
}

export interface TimelineEntry {
  id: string;
  kind: "Role" | "Experience" | "Education";
  title: string;
  organization: string;
  location?: string;
  summary: string;
  period: string;
  badge?: string;
  current?: boolean;
}

export interface ProjectBlogLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  category: string;
  title: string;
  year?: string;
  summary: string;
  bullets?: string[];
  flowSteps: string[];
  flowCaption: string;
  tags: string[];
  liveUrl?: string;
  blogLinks?: ProjectBlogLink[];
  screenshot: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
  details?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  tone: "mint" | "sky";
  subtitle: string;
  groups: SkillGroup[];
}

export interface ContactLink {
  label: string;
  display: string;
  href: string;
  external?: boolean;
  copyValue?: string;
}

export const portfolioData = {
  site: {
    brand: "{NMK}",
    title: "Nagaram Manoj Kumar | SAP ABAP & Joule Studio Developer",
    description:
      "SAP Certified - Joule Studio Developer and SAP ABAP Developer portfolio featuring layered CDS views, OO ALV, BDC/BAPI, DDIC, enhancements, and Python/AI projects.",
    resumeUrl: "/resume.pdf",
    resumeDownloadName: "Nagaram_Manoj_Kumar_Resume.pdf",
    footerYear: "2026",
    footerRole: "SAP ABAP Developer",
  },

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavLink[],

  hero: {
    name: "Nagaram Manoj Kumar",
    headlineBefore: "I build ABAP reports that turn SAP data into ",
    headlineAccent: "clear answers.",
    subtitle: "SAP ABAP Developer",
    certPill: {
      label: "SAP Certified · Joule Studio Developer",
      href: "https://www.credly.com/badges/6e0323d6-3794-447c-9805-ed4a3d18608d/public_url",
    },
    primaryCta: { label: "See my projects", href: "#projects" },
    secondaryCta: { label: "View resume", href: "/resume.pdf" },
    codeCard: {
      title: "ZCL_MANOJ_KUMAR",
      badge: "ABAP Class",
      sourceMeta: "SAP ABAP · Joule Studio · Python / AI",
      fieldsMeta: "8 projects",
      rawCode: `CLASS zcl_manoj_kumar DEFINITION FINAL.
  PUBLIC SECTION.
    CONSTANTS:
      name      TYPE string VALUE 'Nagaram Manoj Kumar',
      role      TYPE string VALUE 'SAP ABAP Developer',
      cert      TYPE string VALUE 'SAP Joule Studio Dev',
      degree    TYPE string VALUE 'B.Tech CSE (AI) | 2022-2026',
      training  TYPE string VALUE 'JKS Learning | SAP ABAP',
      sap_stack TYPE string VALUE 'CDS · OO ALV · BDC · BAPI',
      py_stack  TYPE string VALUE 'Python · FastAPI · RAG · ML',
      status    TYPE string VALUE 'Open to opportunities'.
ENDCLASS.`,
    },
  },

  about: {
    eyebrow: "Background",
    heading: "About me",
    paragraphs: [
      "I am a B.Tech graduate in Computer Science & Engineering (AI) from Parul University, focused on building practical software that solves real-world business problems.",
      "Through hands-on SAP ABAP training at JKS Learning and end-to-end project work across sales and warehouse workflows, I learned to translate functional requirements into clean, dependable SAP solutions.",
      "Now certified as an SAP Joule Studio Developer, I combine SAP ABAP fundamentals with Python and AI/ML experience — approaching problems from both an enterprise and intelligent-application perspective.",
    ],
    highlights: [
      { value: "08", label: "Projects (6 SAP · 2 Python/AI)" },
      { value: "7.5/10", label: "B.Tech CSE (AI) CGPA" },
      { value: "93.1%", label: "Intermediate (MPC)" },
    ] satisfies AboutHighlight[],
    certification: {
      id: "sap-joule-studio-developer",
      title: "SAP Certified - Joule Studio Developer",
      shortTitle: "Joule Studio Developer",
      issuer: "SAP · Verified on Credly",
      badgeImage: "/images/sap-joule-badge.png",
      badgeAlt: "Official SAP Certified - Joule Studio Developer digital badge",
      verifyUrl:
        "https://www.credly.com/badges/6e0323d6-3794-447c-9805-ed4a3d18608d/public_url",
      summary:
        "Validates fundamental and core knowledge of the Joule Studio Developer profile and the technical skills to contribute on a project team in a mentored role.",
    } satisfies CertificationItem,
    timelineHeading: "Journey & Education",
    timeline: [
      {
        id: "open-roles",
        kind: "Role",
        title: "SAP ABAP Developer",
        organization: "Open for Opportunities",
        summary:
          "Seeking an SAP ABAP Developer role to apply practical reporting, development, and problem-solving skills in a real-world team.",
        period: "NOW",
        badge: "Available",
        current: true,
      },
      {
        id: "trainee",
        kind: "Experience",
        title: "SAP ABAP Trainee",
        organization: "JKS Learning",
        summary:
          "Built business-oriented SAP solutions around sales and warehouse processes, focusing on converting functional needs into clean code.",
        period: "2026",
        badge: "Hands-on Training",
      },
      {
        id: "btech",
        kind: "Education",
        title: "B.Tech — CSE (AI)",
        organization: "Parul University",
        location: "Gujarat",
        summary:
          "Built a strong foundation in software development, databases, problem-solving, and AI while growing into enterprise SAP technologies.",
        period: "2022–2026",
        badge: "CGPA 7.5/10",
      },
      {
        id: "intermediate",
        kind: "Education",
        title: "Intermediate — MPC",
        organization: "Sanagala Prameela Junior College",
        location: "Andhra Pradesh",
        summary:
          "Completed higher secondary education with strong analytical and mathematical fundamentals.",
        period: "2020–2022",
        badge: "93.1%",
      },
    ] satisfies TimelineEntry[],
  },

  projects: {
    heading: "Projects",
    intro:
      "Eight hands-on projects spanning enterprise SAP ABAP reporting, data migration, enhancements, DDIC, and deployed Python / AI applications.",
    featuredSap: {
      heading: "Featured SAP ABAP Projects",
      items: [
        {
          id: "sales-order-lifecycle",
          index: "01",
          category: "SAP ABAP / CDS Views",
          title: "Sales Order Lifecycle Report",
          year: "2026",
          summary:
            "Order-to-delivery-and-billing reporting built on layered CDS views with status tracking in an OO ALV report.",
          bullets: [
            "Sales Order to Delivery and Billing reporting with layered CDS views: base, aggregation, composite, consumption.",
            "OO ALV report using CL_SALV_TABLE with selection-screen filters.",
            "Calculates Open Quantity, Delivery %, Billing % and Business Status.",
          ],
          flowSteps: ["base", "aggregation", "composite", "consumption"],
          flowCaption: "Layered CDS views feeding CL_SALV_TABLE OO ALV output",
          tags: ["Layered CDS", "CL_SALV_TABLE", "OO ALV", "Selection Screen"],
          blogLinks: [
            {
              label: "Blog",
              url: "https://manojtechhub.blogspot.com/2027/01/end-to-end-sales-order-lifecycle-report.html",
            },
          ],
          screenshot: {
            src: "/images/sales-order-lifecycle.png",
            alt: "Sales Order Lifecycle Report showcase showing the selection screen, consolidated delivery and billing ALV output, and technical highlights",
            width: 1600,
            height: 900,
            caption:
              "Sales Order Lifecycle Report — selection screen and ALV output",
          },
        },
        {
          id: "warehouse-material-backlog",
          index: "02",
          category: "SAP ABAP / Interactive ALV",
          title: "Warehouse Material Backlog Report",
          year: "2026",
          summary:
            "Interactive backlog report combining CDS views and Open SQL with editable fields, database updates, and SAP transaction drill-down.",
          bullets: [
            "Uses CDS views and Open SQL across sales order, material stock, customer, schedule line and delivery data.",
            "Interactive OO ALV Grid with editable fields, automatic backlog calculations and database insert/update.",
            "Double-click navigation to MM03, VA03, VL03N and XD03.",
          ],
          flowSteps: [
            "CDS + Open SQL",
            "OO ALV Grid",
            "MM03 · VA03 · VL03N · XD03",
          ],
          flowCaption:
            "Backlog calculation, DB insert/update, and transaction navigation",
          tags: ["CDS Views", "Open SQL", "OO ALV Grid", "DB Insert / Update"],
          blogLinks: [
            {
              label: "Hashnode",
              url: "https://manojtechhub.hashnode.dev/warehouse-material-backlog-report-in-sap-abap-a-real-world-project-implementation",
            },
            {
              label: "Blog",
              url: "https://manojtechhub.blogspot.com/2026/12/material-warehouse-backlog-report.html",
            },
          ],
          screenshot: {
            src: "/images/warehouse-material-backlog.png",
            alt: "Warehouse Material Backlog Report showcase showing the selection screen, interactive ALV grid output, and backlog dispatch statuses",
            width: 1600,
            height: 900,
            caption:
              "Warehouse Material Backlog Report — selection screen and ALV output",
          },
        },
      ] satisfies ProjectItem[],
    },
    moreSap: {
      heading: "More SAP ABAP Work",
      items: [
        {
          id: "material-master-upload",
          index: "03",
          category: "SAP ABAP / BDC & BAPI",
          title: "Material Master Upload",
          year: "2026",
          summary:
            "Implemented BDC programs for Material Master creation through MM01 using Session Method and Call Transaction, alongside a BAPI-based upload using BAPI_MATERIAL_SAVEDATA.",
          flowSteps: ["Input File", "BDC (MM01) / BAPI", "Material Master"],
          flowCaption:
            "Session Method, Call Transaction, and BAPI_MATERIAL_SAVEDATA",
          tags: [
            "BDC",
            "BAPI_MATERIAL_SAVEDATA",
            "Session Method",
            "Call Transaction",
          ],
          screenshot: {
            src: "/images/material-master-upload.png",
            alt: "Material Master Upload showcase illustrating BDC Session Method, Call Transaction, and BAPI_MATERIAL_SAVEDATA upload flow",
            width: 1600,
            height: 900,
            caption: "Material Master Upload — BDC (MM01) and BAPI upload flow",
          },
        },
        {
          id: "sap-enhancement-framework",
          index: "04",
          category: "SAP ABAP / Enhancements",
          title: "SAP Enhancement Framework",
          year: "2026",
          summary:
            "Worked with the SAP Enhancement Framework, implementing User Exits, Customer Exits, BAdIs, and Implicit/Explicit Enhancements for custom business logic.",
          flowSteps: [
            "Standard SAP",
            "Exits & BAdIs",
            "Custom Logic",
          ],
          flowCaption:
            "User Exits, Customer Exits, BAdIs, and Implicit/Explicit Enhancements",
          tags: [
            "User Exits",
            "Customer Exits",
            "BAdIs",
            "Implicit / Explicit",
          ],
          screenshot: {
            src: "/images/sap-enhancement-framework.png",
            alt: "SAP Enhancement Framework showcase showing User Exits, Customer Exits, BAdI implementations, and Implicit/Explicit enhancements",
            width: 1600,
            height: 900,
            caption:
              "SAP Enhancement Framework — exits, BAdIs, and enhancement spots",
          },
        },
        {
          id: "ddic-object-management",
          index: "05",
          category: "SAP ABAP / Data Dictionary",
          title: "DDIC Object Management",
          year: "2026",
          summary:
            "Created and managed SAP Data Dictionary objects including Domains, Data Elements, Structures, Tables, Views, Search Helps, Lock Objects, and Table Maintenance Generators.",
          flowSteps: ["Domains & Elements", "Tables & Views", "Helps & Locks"],
          flowCaption: "Core Data Dictionary objects and TMG configuration",
          tags: [
            "Domains",
            "Data Elements",
            "Tables & Views",
            "Search Helps",
            "Lock Objects",
          ],
          screenshot: {
            src: "/images/ddic-object-management.png",
            alt: "DDIC Object Management showcase illustrating SAP Domains, Data Elements, Tables, Views, Search Helps, and Lock Objects",
            width: 1600,
            height: 900,
            caption:
              "DDIC Object Management — Data Dictionary objects and maintenance",
          },
        },
        {
          id: "alv-report-suite",
          index: "06",
          category: "SAP ABAP / Reports",
          title: "ALV Report Suite",
          year: "2026",
          summary:
            "Developed ABAP Reports and ALV reports using Selection Screens, Parameters, Select-Options, Internal Tables, Work Areas, and Open SQL queries.",
          flowSteps: ["Selection Screen", "Open SQL & Tables", "ALV Output"],
          flowCaption: "Parameters, Select-Options, and dynamic report output",
          tags: [
            "Selection Screens",
            "Parameters",
            "Select-Options",
            "Internal Tables",
            "Open SQL",
          ],
          screenshot: {
            src: "/images/alv-report-suite.png",
            alt: "ALV Report Suite showcase featuring selection screens, CL_SALV_TABLE output, sorting, filtering, and export options",
            width: 1600,
            height: 900,
            caption: "ALV Report Suite — selection screens and ALV reporting",
          },
        },
      ] satisfies ProjectItem[],
    },
    pythonAi: {
      heading: "Python & AI Projects",
      items: [
        {
          id: "medical-ai-expert",
          index: "07",
          category: "AI / RAG-Based Chatbot",
          title: "Medical AI Expert",
          summary:
            "Full-stack AI medical assistant using Retrieval-Augmented Generation (RAG) with Groq LLM, LLaMA 3, and Pinecone vector database for context-aware clinical Q&A, custom medical document retrieval, and an integrated hospital locator.",
          flowSteps: ["Query", "Pinecone RAG", "Groq / LLaMA 3", "Clinical Q&A"],
          flowCaption:
            "Flask backend with HuggingFace embeddings and OpenStreetMap hospital locator",
          tags: [
            "Python",
            "Flask",
            "RAG",
            "Groq LLM",
            "LLaMA 3",
            "Pinecone",
            "HuggingFace",
            "OpenStreetMap",
          ],
          liveUrl: "https://medicalassistance-nmk.onrender.com/",
          screenshot: {
            src: "/images/medical-ai-expert.png",
            alt: "Medical AI Expert web app interface showing clinical Q&A chat, daily health tips, AI insights, and hospital locator button",
            width: 1600,
            height: 900,
            caption: "Medical AI Expert — RAG clinical Q&A interface",
          },
        },
        {
          id: "movie-recommendation-system",
          index: "08",
          category: "Machine Learning / Python",
          title: "Movie Recommendation System",
          summary:
            "Content-based Movie Recommendation System built with Python, Scikit-learn, FastAPI, Streamlit, and the TMDB API. Recommends movies using TF-IDF vectorization and Cosine Similarity with movie details, posters, genres, and metadata.",
          flowSteps: ["Movie Query", "TF-IDF + Cosine", "FastAPI + TMDB", "Streamlit UI"],
          flowCaption:
            "Content-based and genre-based recommendations powered by NLTK & Scikit-learn",
          tags: [
            "Python",
            "FastAPI",
            "Streamlit",
            "Scikit-learn",
            "TF-IDF",
            "Cosine Similarity",
            "NLTK",
            "TMDB API",
          ],
          liveUrl: "https://movie-recomendation-project.onrender.com",
          screenshot: {
            src: "/images/movie-recommendation-system.png",
            alt: "Movie Recommendation System Streamlit interface showing keyword search, category menu, and top-rated movie recommendations",
            width: 1600,
            height: 900,
            caption: "Movie Recommendation System — Streamlit & FastAPI interface",
          },
        },
      ] satisfies ProjectItem[],
    },
  },

  skills: {
    heading: "Skills",
    intro:
      "Balanced across enterprise SAP ABAP development and a strong Python, backend, and AI/ML foundation.",
    categories: [
      {
        id: "sap-abap",
        label: "SAP ABAP",
        tone: "mint",
        subtitle: "Core language, reporting, integration, HANA, and tooling",
        groups: [
          {
            id: "core-hana",
            title: "Core & HANA",
            skills: [
              "DDIC",
              "Open SQL",
              "Object-Oriented ABAP",
              "CDS Views",
              "ABAP on HANA",
              "Debugging",
              "Error Handling",
            ],
            details:
              "DDIC objects: Domains, Data Elements, Structures, Tables, Views, Search Helps, Lock Objects, and Table Maintenance Generators.",
          },
          {
            id: "reports-screens",
            title: "Reports, screens & forms",
            skills: [
              "ALV",
              "OO ALV",
              "Module Pool",
              "Smart Forms",
              "Adobe Forms",
            ],
            details:
              "Selection Screens, Parameters, Select-Options, Internal Tables, and Work Areas.",
          },
          {
            id: "integration-extensions-tools",
            title: "Integration, extensions & tools",
            skills: [
              "BDC",
              "BAPI",
              "OData",
              "SAP Enhancements",
              "SAP Joule Studio",
              "SAP GUI",
              "Eclipse (ADT)",
            ],
            details:
              "MM01 uploads (Session & Call Transaction), BAPI_MATERIAL_SAVEDATA, User/Customer Exits, BAdIs, and Implicit / Explicit Enhancements.",
          },
        ],
      },
      {
        id: "python-ai",
        label: "Python, AI & Programming",
        tone: "sky",
        subtitle: "Full-stack Python APIs, LLM/RAG systems, and CS fundamentals",
        groups: [
          {
            id: "python-backend",
            title: "Python & backend",
            skills: [
              "Python",
              "Flask",
              "FastAPI",
              "Django",
              "Streamlit",
              "REST APIs",
            ],
            details:
              "Interactive web applications, REST APIs, and deployed full-stack services.",
          },
          {
            id: "ai-ml",
            title: "AI & machine learning",
            skills: [
              "Machine Learning",
              "TensorFlow",
              "Scikit-learn",
              "RAG",
              "LangChain",
              "NLTK",
            ],
            details:
              "LLM apps with Groq / LLaMA 3, Pinecone vector search, HuggingFace embeddings, and content-based recommenders.",
          },
          {
            id: "languages-db-web",
            title: "Languages, DB & web",
            skills: ["Java", "SQL", "MySQL", "HTML", "CSS", "Git / GitHub"],
            details:
              "Problem-solving fundamentals, relational databases, and version control.",
          },
        ],
      },
    ] satisfies SkillCategory[],
  },

  contact: {
    availabilityLabel: "Open for opportunities",
    heading: "Open to SAP ABAP developer roles.",
    subtitle:
      "SAP Certified Joule Studio Developer with hands-on SAP ABAP and Python/AI project work. View my resume or reach out directly.",
    primaryCta: { label: "View resume", href: "/resume.pdf" },
    secondaryCta: {
      label: "Download PDF",
      href: "/resume.pdf",
      download: "Nagaram_Manoj_Kumar_Resume.pdf",
    },
    links: [
      {
        label: "Email",
        display: "nagarammanojkumar3@gmail.com",
        href: "mailto:nagarammanojkumar3@gmail.com",
        copyValue: "nagarammanojkumar3@gmail.com",
      },
      {
        label: "LinkedIn",
        display: "linkedin.com/in/manojkumar-nagaram",
        href: "https://linkedin.com/in/manojkumar-nagaram",
        external: true,
      },
      {
        label: "GitHub",
        display: "github.com/Zinb-NMK",
        href: "https://github.com/Zinb-NMK",
        external: true,
      },
      {
        label: "Hashnode",
        display: "hashnode.com/@manojtech",
        href: "https://hashnode.com/@manojtech",
        external: true,
      },
      {
        label: "Blog",
        display: "manojtechhub.blogspot.com",
        href: "https://manojtechhub.blogspot.com/",
        external: true,
      },
    ] satisfies ContactLink[],
  },
} as const;
