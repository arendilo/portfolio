import type { Certificate, Experience, Skill } from "./types";

export const site = {
  name: "Earendilo",
  logo: "earendilo",
  cv: "/CV_Earendilo.pdf",
  footerNote: "DESIGNED & BUILT WITH LOVE AND PASSION.",
  hero: {
    corner: "DESIGN & CREATION",
    volume: "PORTFOLIO / 2026",
    greeting: "hi, I'm",
    labelMint: "UI/UX DESIGN",
    labelYellow: "FRONTEND & MUSIC",
    role: "Computer Science student",
    location: "BINUS University",
    availability: "OPEN TO NEW ADVENTURES & CREATIVE COLLABORATIONS",
    headline: ["A little bit of everything,", "on purpose."],
    lede: "A Computer Science student who moves between Figma frames, lines of code, and GarageBand sessions. I like making things that are useful, a little playful, and unmistakably mine.",
  },
  about: {
    title: "hey, what's up?",
    paragraphs: [
      "I'm a UI/UX designer who genuinely loves what I do. I started learning design back in high school and haven't stopped since.",
      "I believe design isn't just about making things look pretty, it's the best way to express how you feel and tell a story.",
      "I'm an extrovert at heart, so I thrive in team settings where ideas bounce around and something bigger gets built together. I also dabble in graphic design, frontend coding, and songwriting, because when I don't have words to say out loud, I put them in a song instead.",
      "What I care about: Building things that feel warm and human, even when they're technical, clean interfaces, thoughtful code, and honest storytelling.",
    ],
    stickers: ["UI/UX design", "Frontend development", "Graphic design", "Songwriting"],
    portrait: "/images/about/portrait1.png",
    portraitAlt: "Portrait of Earendilo",
    pixel: "/images/about/portrait2.png",
    pixelAlt: "Pixel art avatar of Earendilo",
  },
  contact: {
    intro: "I'm always open to new adventures and creative collaborations. Say hi!",
    email: "earendilo.hardiyan@binus.ac.id",
    phone: "+62 812-8846-7698",
    socials: [
      { label: "LinkedIn", href: "https://linkedin.com/in/earendilohardiyan/" },
      { label: "Instagram", href: "https://www.instagram.com/earndilo/" },
      { label: "Behance", href: "https://www.behance.net/dilosblog" },
      {
        label: "Spotify",
        href: "https://open.spotify.com/artist/2UfcVm0ywszIjELdLXjzBc?si=ScSi7GQ7Rb-5ZwWjm5N5Hw",
      },
    ],
  },
};

// Newest first. Add or remove entries freely; numbering is automatic.
export const experiences: Experience[] = [
  {
    role: "Freshman Chaperone Committee - Freshman Leader & Freshman Partner",
    company: "BINUS University",
    time: "2025 — 2026",
    text: "I mentored new students through orientation and their first year, helping them adapt to campus culture and academic life while providing major-specific guidance under the First Year Program (FYP).",
    tags: ["Volunteer", "Mentoring", "First Year Program"],
  },
  {
    role: "HIMTI Creative and Design Activist",
    company: "BINUS University",
    time: "2023",
    text: "Served as a Creative and Design Activist for HIMTI (BINUS University's IT Student Organization), spearheading the creation of engaging social media assets, custom logos, and event posters. Effectively translated organizational goals into cohesive visual identities, driving student engagement and successfully promoting various IT-focused initiatives through high-quality, targeted graphic design.",
    tags: ["Volunteer", "Graphic design", "Social media"],
  },
  {
    role: "High School Yearbook Design Freelance",
    company: "Commissions",
    time: "2023",
    text: "Spearheaded the comprehensive design of a high school yearbook, managing all layout composition, typography, and image editing. Successfully translated the school's identity and milestones into cohesive, visually engaging graphics, overseeing the creative process from initial concept to final print-ready production.",
    tags: ["Freelance", "Layout", "Typography"],
  },
  {
    role: "UI/UX Designer Internship",
    company: "PT. Ako Media Asia (SALT)",
    time: "2022 — 2023",
    text: "Designed and developed user-centric interfaces and interactive prototypes using Figma, Photoshop, and Illustrator. Translated complex client concepts into clean, functional designs with a strong emphasis on intuitive layouts and visual hierarchy. Drove iterative design processes by effectively integrating stakeholder feedback to optimize usability and ensure visual consistency across all digital touchpoints.",
    tags: ["Figma", "Photoshop", "Illustrator"],
  },
  {
    role: "Graduation Event Committee",
    company: "SMK Pustek Serpong",
    time: "2022",
    text: "Coordinated comprehensive event logistics and served as a core member of the documentation team for a graduation ceremony. Managed end-to-end operations—including venue setup, guest arrangements, and team communication—while simultaneously capturing and archiving high-quality visual assets to preserve key event milestones.",
    tags: ["Event logistics", "Documentation", "Teamwork"],
  },
];

// Grouped by category on the home page. Add a skill with a new category and a
// new group appears automatically.
export const skills: Skill[] = [
  { icon: "Fg", title: "Figma", category: "Design" },
  { icon: "Ps", title: "Adobe Photoshop", category: "Design" },
  { icon: "Ai", title: "Illustrator", category: "Design" },
  { icon: "UX", title: "UI/UX & AI Design", category: "Design" },
  { icon: "AI", title: "AI-Powered Prototyping", category: "Design" },
  { icon: "Gn", title: "Generative AI for Asset Creation", category: "Design" },
  { icon: "Rs", title: "AI-Assisted User Research & Persona Design", category: "Design" },
  { icon: "Cd", title: "Claude Design", category: "Design" },
  { icon: "</>", title: "HTML", category: "Code" },
  { icon: "{ }", title: "CSS", category: "Code" },
  { icon: "JS", title: "JavaScript", category: "Code" },
  { icon: "No", title: "Node.js/Express", category: "Code" },
  { icon: "Fl", title: "Flutter", category: "Code" },
  { icon: "An", title: "Android SDK", category: "Code" },
  { icon: "Kt", title: "Kotlin", category: "Code" },
  { icon: "Xm", title: "XML", category: "Code" },
  { icon: "Ph", title: "PHP", category: "Code" },
  { icon: "La", title: "Laravel 11", category: "Code" },
  { icon: "Py", title: "Python", category: "Code" },
  { icon: "Sq", title: "MySQL", category: "Code" },
  { icon: "C++", title: "C++", category: "Code" },
  { icon: "Cc", title: "Claude Code", category: "Code" },
  { icon: "Sw", title: "Songwriting", category: "Music" },
  { icon: "Mm", title: "Mixing & Mastering", category: "Music" },
  { icon: "Gb", title: "GarageBand", category: "Music" },
  { icon: "Bl", title: "BandLab", category: "Music" },
  { icon: "Lp", title: "Logic Pro", category: "Music" },
];

export const certificates: Certificate[] = [
  {
    id: "front-end-development",
    name: "Front-End Development",
    issuer: "MySkill",
    date: "September 24, 2026",
    category: "FRONTEND",
    description:
      "Verified certificate of achievement in Front-End Web Development, covering core HTML5, CSS3 styling, modern JavaScript, responsive layout engineering, and web UI architecture.",
    tools: ["HTML5", "CSS3", "Modern JavaScript", "Responsive Web Architecture"],
    pdf: "/certificates/front-end-development.pdf",
    thumbnail: "/certificates/thumbnails/front-end-development.webp",
  },
  {
    id: "internet-introduction",
    name: "Internet Introduction",
    issuer: "MySkill",
    date: "September 22, 2026",
    category: "NETWORKING & WEB",
    description:
      "Verified certificate of achievement in Internet Fundamentals, covering web networking principles, HTTP/HTTPS protocols, web client-server architecture, and foundational internet technologies.",
    tools: ["Internet Protocols", "Client-Server Architecture", "HTTP/HTTPS", "Web Fundamentals"],
    pdf: "/certificates/internet-introduction.pdf",
    thumbnail: "/certificates/thumbnails/internet-introduction.webp",
  },
  {
    id: "back-end-development",
    name: "Back-End Development",
    issuer: "MySkill",
    date: "September 26, 2026",
    category: "BACKEND",
    description:
      "Verified certificate of achievement in Back-End Development, covering server-side programming, database integration, and API development.",
    tools: ["Server-Side Programming", "Database Integration", "API Development"],
    pdf: "/certificates/back-end-development.pdf",
    thumbnail: "/certificates/thumbnails/back-end-development.webp",
  },
];
