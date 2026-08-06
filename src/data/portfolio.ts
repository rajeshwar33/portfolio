export const exploreCards = [
  { title: "Work Experience", subtitle: "Professional journey and achievements", href: "/work-experience" },
  { title: "Skills", subtitle: "Technical expertise and soft skills", href: "/skills" },
  { title: "Projects", subtitle: "Portfolio of development work", href: "/projects" },
  { title: "Achievements", subtitle: "Outcome-driven impact and milestones", href: "/achievements" },
  { title: "Education", subtitle: "Academic background and qualifications", href: "/education" },
  { title: "Contact", subtitle: "Let's connect!", href: "/contact" },
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rajeshwar-m" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "30+", label: "Modules Delivered" },
  { value: "10+", label: "Core Technologies" },
];

export const experience = [
  {
    role: "Technology Analyst I / Technology Analyst II / Professional SDE",
    company: "Fiserv",
    period: "July 2021 - Present",
    highlights: [
      "Collections Manager Platform (July 2025 - Present): redesigned a high-traffic UI flow and reduced latency by around 40% by replacing blocking multi-API loading with on-demand calls.",
      "Built client-specific full-stack views across 30+ modules using a configuration-driven DOF framework, standardizing reusable UI and backend patterns.",
      "Designed and developed Java Spring Boot REST APIs for card servicing, account management, and payment workflows in a microservices architecture.",
      "Implemented Redux Toolkit state flows integrated with Spring REST APIs across account, payment, and settlement workflows.",
      "Implemented multilingual support (EN/FR/ES) with i18next for North American deployments and improved reliability through validation and Splunk monitoring.",
      "Built Copilot (Claude)-based AI release agents and a Confluence-backed Sage AI support chatbot, reducing operational manual effort by around 50%.",
      "Added comprehensive unit tests using JUnit/Mockito for Java services and Jest/Vitest for UI workflows.",
      "eCustomer Service Platform (July 2021 - July 2025): led frontend feature delivery in React, building responsive account management views, transaction workflows, and dashboards across desktop and mobile.",
      "Played a key role in UI delivery for onboarding a Fortune 50 client as part of a 3-engineer team; contributed to a Team of the Year release.",
      "Built backend APIs in Java Play Framework to support card servicing workflows and related business operations.",
      "Proposed and shipped 5+ product enhancements that were later adopted as standard capabilities across downstream client deployments.",
      "Implemented WCAG/ADA accessibility improvements, including keyboard navigation and improved screen reader support.",
      "Mentored new engineers and developed onboarding documentation, reducing ramp-up time from around 4 weeks to under 1 week.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Larsen & Toubro Infotech",
    period: "May 2020 - July 2020",
    highlights: [
      "Built an invoice metadata extraction tool using Python, Tesseract OCR, and OpenCV to automate scanned-document parsing.",
      "Developed a desktop upload workflow in Tkinter and received a pre-placement offer for strong internship performance.",
    ],
  },
];

export const skills = {
  Languages: ["JavaScript", "TypeScript", "Java", "C++", "Python", "SQL"],
  FrameworksAndLibraries: ["React", "Redux", "Redux Toolkit", "Spring Boot", "HTML5", "CSS3", "i18next"],
  ToolsAndTooling: ["Vite", "Webpack", "npm", "Axios", "REST APIs", "Git", "Jenkins", "Splunk", "Dynatrace", "Chrome DevTools", "GitHub Copilot"],
  Practices: ["Accessibility", "Responsive UI", "Performance", "Unit Testing", "Release Coordination", "Microservices"],
};

export const projects = [
  {
    title: "Collections Manager Platform",
    summary:
      "Redesigned critical high-traffic UI flows with on-demand APIs and built reusable configuration-driven components for client-specific full-stack modules.",
  },
  {
    title: "eCustomer Service Platform",
    summary:
      "Delivered responsive account management views, transaction workflows, and real-time dashboards while supporting Fortune 50 client onboarding.",
  },
  {
    title: "Invoice Metadata Extraction Tool",
    summary:
      "Created an OCR-powered invoice metadata extraction solution with Python, Tesseract, OpenCV, and a Tkinter desktop upload workflow.",
  },
];

export const achievements = [
  "Team of the Year recognition for high-quality, on-time enterprise delivery.",
  "Shipped 5+ product enhancements adopted as standard capabilities across downstream client deployments.",
  "Mentored new engineers and reduced onboarding time from approximately 4 weeks to under 1 week.",
  "Built AI-assisted internal workflows that reduced release-documentation manual effort by approximately 50%.",
  "Implemented WCAG/ADA accessibility improvements with keyboard navigation and stronger screen reader support.",
];
