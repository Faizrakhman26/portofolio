// ============================================
// Portfolio Data - Mohammad Faiz Rakhman
// All content sourced from CV
// ============================================

export const personalInfo = {
  name: "Mohammad Faiz Rakhman",
  firstName: "Faiz",
  roles: [
    "Data Analyst",
    "Full Stack Developer",
    "UI/UX Enthusiast",
  ],
  tagline:
    "I turn raw data into actionable insights and build web applications that people actually enjoy using.",
  email: "mohfaiz029@gmail.com",
  phone: "088235697061",
  location: "Lamongan, Jawa Timur, Indonesia",
  linkedin: "https://www.linkedin.com/in/faiz-rakhman-220a632b1",
  about: `A highly motivated and adaptable individual with a strong passion for data analysis and software development. Currently pursuing a degree in Information Systems at Universitas Negeri Surabaya with a GPA of 3.75/4.00. Experienced in teaching, data analytics, and full-stack development - always eager to learn and grow.`,
};

export const education = {
  university: "Universitas Negeri Surabaya",
  location: "Ketintang, Jawa Timur, Indonesia",
  degree: "S1 Sistem Informasi",
  gpa: "3.75 / 4.00",
  period: "Aug 2022 - Aug 2026",
  highlights: [
    "Project Leader & System Designer for restaurant database system",
    "Full Stack Developer for web programming coursework",
    "Teaching Assistant for Database course (3 classes, 2023 batch)",
  ],
};

export const experiences = [
  {
    id: 1,
    role: "Teaching Assistant - Database Course",
    company: "Universitas Negeri Surabaya",
    period: "Feb - Jun 2024",
    type: "Teaching",
    points: [
      "Delivered weekly database course materials to 3 classes of Information Systems students (2023 batch)",
      "Guided student groups through hands-on database system projects for organizational use cases",
      "Achieved 85% student success rate in final assignments, supported by positive feedback from students and faculty",
    ],
  },
  {
    id: 2,
    role: "Data Analyst Participant - MSIB Batch 7",
    company: "Data Academy",
    period: "Sep - Dec 2024",
    type: "Program",
    points: [
      "Processed and analyzed data using Python (Pandas, NumPy) to uncover trends, patterns, and key insights",
      "Built interactive dashboards in Tableau for visual data storytelling and decision support",
      "Completed real-world projects covering data cleaning, statistical analysis, and case studies on analytics in industry",
    ],
  },
  {
    id: 3,
    role: "Data Entry Intern",
    company: "Badan Pusat Statistik (BPS) - Kab. Lamongan",
    period: "Jan - Jun 2025",
    type: "Internship",
    points: [
      "Executed data entry for the National Socioeconomic Survey (Susenas) over a 6-month internship period",
      "Ensured data accuracy and completeness in accordance with BPS standards and procedures",
      "Supported statistical data processing for institutional reporting needs",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Website Service Desk",
    category: "Web Dev",
    date: "Dec 2025",
    course: "Project Management Course",
    role: "Front End Developer",
    description:
      "A service desk platform built with React JS and Tailwind CSS, integrating front end with backend APIs and implementing Single Sign-On (SSO) for seamless cross-project authentication.",
    tech: ["React", "Tailwind CSS", "REST API", "SSO"],
    featured: true,
  },
  {
    id: 2,
    title: "European Bicycle Sales Strategy",
    category: "Data",
    date: "Dec 2024",
    course: "Data Analyst Academy - Final Project",
    role: "Data Analyst",
    description:
      "Analyzed sales, revenue, and discount data across multiple regions to identify profit optimization opportunities. Built interactive Tableau dashboards showcasing regional sales, top products, and customer contribution to revenue.",
    tech: ["Python", "Excel", "Tableau"],
    featured: true,
  },
  {
    id: 3,
    title: "Supermarket Sales Analysis",
    category: "Data",
    date: "Nov 2024",
    course: "Data Analyst Academy",
    role: "Data Analyst",
    description:
      "Analyzed daily sales trends, purchase patterns, and top products using Python. Developed Tableau dashboards for weekly trends, product contribution, and per-location sales. Provided strategic recommendations for promotions and product placement.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "Tableau"],
    featured: false,
  },
  {
    id: 4,
    title: "Library Information System (Web)",
    category: "Web Dev",
    date: "Jun 2024",
    course: "Web Programming Course",
    role: "Full Stack Developer",
    description:
      "Built a complete library management web app with HTML, CSS, JavaScript frontend and PHP backend handling CRUD operations, optimized with MySQL for high performance.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    featured: false,
  },
  {
    id: 5,
    title: "Concert Ticket Booking App (UI/UX)",
    category: "UI/UX",
    date: "Nov 2023",
    course: "Software Engineering Course",
    role: "UI/UX Designer",
    description:
      "Designed the full user flow for a concert ticket booking application using Figma, based on market and user research. Conducted usability testing with target users for iterative design improvements.",
    tech: ["Figma", "User Research", "Prototyping"],
    featured: false,
  },
  {
    id: 6,
    title: "Library System (Desktop App)",
    category: "Web Dev",
    date: "Nov 2023",
    course: "Object-Oriented Programming Course",
    role: "Developer",
    description:
      "Desktop application for managing books, members, and loans built with Java and MySQL. Focused on clean OOP architecture, debugging, and code optimization for optimal performance.",
    tech: ["Java", "MySQL", "OOP"],
    featured: false,
  },
  {
    id: 7,
    title: "Health Clinic Website (UI/UX)",
    category: "UI/UX",
    date: "Jun 2023",
    course: "Human-Computer Interaction Course",
    role: "UI/UX Designer",
    description:
      "Created wireframes and mockups for a health clinic website in Figma. Conducted user research to understand needs and preferences, and developed interactive prototypes for testing and validation.",
    tech: ["Figma", "Wireframing", "User Research"],
    featured: false,
  },
  {
    id: 8,
    title: "Restaurant Management System",
    category: "Web Dev",
    date: "Jun 2023",
    course: "Database Course",
    role: "Project Leader & System Designer",
    description:
      "Designed and implemented a restaurant database system using MS Access for menu management, ordering, and inventory tracking. Led the team as Project Leader and System Designer.",
    tech: ["MS Access", "Database Design", "SQL"],
    featured: false,
  },
];

export const skills = {
  programming: [
    { name: "JavaScript" },
    { name: "Python" },
    { name: "PHP" },
    { name: "Java" },
    { name: "C++" },
    { name: "C#" },
    { name: "HTML/CSS" },
  ],
  database: [
    { name: "MySQL" },
    { name: "PostgreSQL" },
    { name: "MongoDB" },
    { name: "MS Access" },
  ],
  tools: [
    { name: "React" },
    { name: "Tailwind CSS" },
    { name: "Figma" },
    { name: "Tableau" },
    { name: "Git" },
    { name: "Pandas" },
  ],
  soft: [
    "Bahasa Indonesia",
    "English",
    "Fast Learner",
    "Works Under Pressure",
    "Adaptable",
    "Team Player",
  ],
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
