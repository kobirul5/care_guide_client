export const projectItems = [
  {
    title: "Nexa — a smarter way to move",
    type: "Digital product · 2025",
    image: "/home/projects/1.png",
  },
  {
    title: "Kinetica — motion with meaning",
    type: "Brand & digital · 2025",
    image: "/home/projects/2.png",
  },
  {
    title: "Redefine your everyday",
    type: "Campaign · 2024",
    image: "/home/projects/3.png",
  },
  {
    title: "A more human kind of banking",
    type: "Digital product · 2024",
    image: "/home/projects/4.png",
  },
  {
    title: "Work that works for everyone",
    type: "Web experience · 2024",
    image: "/home/projects/5.png",
  },
  {
    title: "Ideas made to move you",
    type: "Creative direction · 2024",
    image: "/home/projects/6.png",
  },
];

export const services = [
  {
    number: "01",
    title: "Web Development & DevOps Engineering",
    description:
      "Engaging websites and SEO services built to grow your digital presence and user interaction.",
    tags: ["Web Development", "DevOps Engineering", "SEO Optimization"],
    image: "photo-1519389950473-47ba0277781c",
  },
  {
    number: "02",
    title: "AI Automation & Digital Marketing",
    description:
      "Data-driven marketing strategies including SEO, social media, and content to increase visibility.",
    tags: ["AI Automation", "Content Strategy", "Social Media Marketing"],
    image: "photo-1485827404703-89b55fcc595e",
  },
  {
    number: "03",
    title: "Back Office Support Services",
    description:
      "Reliable back-office teams managing billing, reporting, data entry, and admin coordination tasks.",
    tags: ["Data Entry", "Billing Support", "Admin Coordination"],
    image: "photo-1521737711867-e3b97375f902",
  },
  {
    number: "04",
    title: "Creative Image & Video Production",
    description:
      "Stories and visuals shaped to make your brand memorable across every channel.",
    tags: ["Image Editing", "Visual Content", "Video Production"],
    image: "photo-1492619375914-88005aa9e8fb",
  },
  {
    number: "05",
    title: "SEO & Content Optimization",
    description:
      "Get found by the right people with useful content and thoughtful search strategy.",
    tags: ["SEO Strategy", "Keyword Research", "Organic Growth"],
    image: "photo-1454165804606-c3d57bc86b40",
  },
];

export const journalItems = [
  {
    title: "Essential principles for effective UX design",
    description:
      "One fundamental organizational principle that everyone should embrace is clarity in communication.",
    image: "photo-1521737711867-e3b97375f902",
  },
  {
    title: "What space is vital in design aesthetics?",
    description:
      "Thoughtful use of space gives every idea room to feel clear, useful, and balanced.",
    image: "photo-1494438639946-1ebd1d20bf85",
  },
  {
    title: "Color theory is key for impactful design",
    description:
      "The right colors help businesses communicate their character and connect with people.",
    image: "photo-1490750967868-88aa4486c946",
  },
  {
    title: "A thoughtful approach to digital growth",
    description:
      "Clear goals and consistent execution turn digital strategy into lasting progress.",
    image: "photo-1556761175-b413da4baf72",
  },
  {
    title: "Small details make a big difference",
    description:
      "Careful design decisions create smoother experiences across every touchpoint.",
    image: "photo-1497366216548-37526070297c",
  },
  {
    title: "Building better teams for a better future",
    description:
      "Strong collaboration helps people do their best work and grow together.",
    image: "photo-1522071820081-009f0129c71c",
  },
];

export const photo = (id: string, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
