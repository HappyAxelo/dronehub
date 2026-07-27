export interface Technology {
  slug: string;
  title: string;
  category: string;
  /** Optional real image (Unsplash) shown over a gradient base that never breaks. */
  image?: string;
  /** Tailwind gradient classes used as the always-visible base + fallback. */
  gradient: string;
  accent: string;
}

/**
 * Featured technologies showcased on the homepage grid.
 * Images layer over a guaranteed gradient so the UI stays premium even offline.
 */
export const technologies: Technology[] = [
  {
    slug: "mavic-3-enterprise",
    title: "DJI Mavic 3 Enterprise",
    category: "Survey & Mapping",
    image:
      "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80",
    gradient: "from-deepblue-800 via-deepblue-700 to-deepblue-950",
    accent: "#1E88E5",
  },
  {
    slug: "mavic-3-thermal",
    title: "DJI Mavic 3 Thermal",
    category: "Thermal Imaging",
    image:
      "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=1200&q=80",
    gradient: "from-deepblue-900 via-deepblue-800 to-navy",
    accent: "#ff7a45",
  },
  {
    slug: "fixed-wing-uav",
    title: "Fixed-Wing UAV",
    category: "Long-Endurance",
    image:
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=1200&q=80",
    gradient: "from-deepblue-700 via-deepblue-800 to-deepblue-950",
    accent: "#1E88E5",
  },
  {
    slug: "research-quadcopters",
    title: "Research Quadcopters",
    category: "Custom Platforms",
    image:
      "https://images.unsplash.com/photo-1521405924368-64c5b84bec60?auto=format&fit=crop&w=1200&q=80",
    gradient: "from-deepblue-800 via-deepblue-900 to-navy",
    accent: "#5eead4",
  },
  {
    slug: "autonomous-navigation",
    title: "Autonomous Navigation",
    category: "PX4 · ROS",
    gradient: "from-deepblue-600 via-deepblue-800 to-deepblue-950",
    accent: "#1E88E5",
  },
  {
    slug: "computer-vision",
    title: "Computer Vision",
    category: "AI on the Edge",
    gradient: "from-deepblue-700 via-deepblue-900 to-navy",
    accent: "#a78bfa",
  },
  {
    slug: "lidar-mapping",
    title: "LiDAR & 3D Mapping",
    category: "Point Clouds",
    gradient: "from-deepblue-800 via-deepblue-950 to-navy-deep",
    accent: "#38bdf8",
  },
  {
    slug: "multispectral",
    title: "Multispectral Imaging",
    category: "Precision Agriculture",
    gradient: "from-deepblue-700 via-deepblue-800 to-deepblue-900",
    accent: "#4ade80",
  },
];
