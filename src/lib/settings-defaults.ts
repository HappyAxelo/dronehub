/** Client-safe settings shape + defaults (no server-only imports). */

export type Settings = {
  logoUrl: string | null;
  siteName: string;
  shortName: string;
  org: string;
  parent: string;
  tagline: string;
  aboutIntro: string;
  mission: string;
  vision: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  addressCity: string;
  mapLabel: string;
  heroEyebrow: string;
  heroLine1: string;
  heroLine2: string;
  heroLine3: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaPrimaryHref: string;
  heroCtaSecondary: string;
  heroCtaSecondaryHref: string;
  newsletterTitle: string;
  newsletterSubtitle: string;
  footerTagline: string;
  twitterUrl: string;
  linkedinUrl: string;
  youtubeUrl: string;
  githubUrl: string;
};

export const DEFAULT_SETTINGS: Settings = {
  logoUrl: null,
  siteName: "Drone Knowledge & Skills Hub",
  shortName: "Drone Hub",
  org: "African Centre of Excellence in Internet of Things (ACEIoT)",
  parent: "College of Science and Technology · University of Rwanda",
  tagline:
    "Africa's leading university hub for drone research, training and autonomous systems.",
  aboutIntro:
    "Based at the African Centre of Excellence in Internet of Things (ACEIoT), University of Rwanda, the Drone Knowledge & Skills Hub develops African talent and technology for autonomous flight — designing, building, flying and applying drones for research, training and real-world impact.",
  mission:
    "To build a critical mass of talent that is conversant with drone technology — from making them and flying them, to maintaining them and applying them across a wide variety of use cases.",
  vision:
    "To become the world's leading drone hub, providing world-class training and research drone outputs that positively impact the lives of people — drone technology for good and for development.",
  email: "aceiot@ur.ac.rw",
  phone: "+250 788 000 000",
  addressLine1: "African Centre of Excellence in Internet of Things (ACEIoT)",
  addressLine2: "College of Science and Technology, University of Rwanda",
  addressCity: "KN 67 St, Nyarugenge · Kigali, Rwanda",
  mapLabel: "Kigali, Rwanda",
  heroEyebrow: "ACEIoT · University of Rwanda",
  heroLine1: "Drone Research.",
  heroLine2: "Innovation.",
  heroLine3: "The Future.",
  heroSubtitle:
    "Africa's leading university hub for drone research, training and autonomous systems.",
  heroCtaPrimary: "Explore Research",
  heroCtaPrimaryHref: "/research",
  heroCtaSecondary: "View the Fleet",
  heroCtaSecondaryHref: "/fleet",
  newsletterTitle: "Research, missions & training — delivered to your inbox.",
  newsletterSubtitle:
    "Join researchers, students and partners across Africa. No noise — just breakthroughs from the Hub.",
  footerTagline:
    "Africa's leading university hub for drone research, training and autonomous systems.",
  twitterUrl: "https://twitter.com",
  linkedinUrl: "https://linkedin.com",
  youtubeUrl: "https://youtube.com",
  githubUrl: "https://github.com",
};
