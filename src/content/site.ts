export const site = {
  name: "Drone Knowledge & Skills Hub",
  shortName: "Drone Hub",
  org: "African Centre of Excellence in Internet of Things (ACEIoT)",
  parent: "College of Science and Technology · University of Rwanda",
  tagline: "Africa's leading university hub for drone research, training and autonomous systems.",
  location: {
    line1: "African Centre of Excellence in Internet of Things (ACEIoT)",
    line2: "College of Science and Technology, University of Rwanda",
    city: "KN 67 St, Nyarugenge · Kigali, Rwanda",
  },
  email: "aceiot@ur.ac.rw",
  phone: "+250 788 000 000",
  socials: [
    { label: "X / Twitter", href: "https://twitter.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "YouTube", href: "https://youtube.com" },
    { label: "GitHub", href: "https://github.com" },
  ],
};

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Research", href: "/research" },
  { label: "Fleet", href: "/fleet" },
  { label: "Training", href: "/training" },
  { label: "Impact", href: "/#impact" },
  { label: "News", href: "/news" },
  { label: "People", href: "/people" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Explore",
    items: [
      { label: "About the Hub", href: "/about" },
      { label: "Research & Innovation", href: "/research" },
      { label: "Drone Fleet", href: "/fleet" },
      { label: "Training Programs", href: "/training" },
      { label: "Publications", href: "/publications" },
    ],
  },
  {
    title: "Discover",
    items: [
      { label: "News & Events", href: "/news" },
      { label: "Gallery", href: "/gallery" },
      { label: "Partners", href: "/#partners" },
      { label: "People", href: "/people" },
    ],
  },
  {
    title: "Engage",
    items: [
      { label: "Apply for Training", href: "/training#apply" },
      { label: "Collaborate", href: "/contact" },
      { label: "Media Library", href: "/gallery" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
