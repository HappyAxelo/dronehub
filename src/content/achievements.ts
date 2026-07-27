export interface Achievement {
  slug: string;
  partner: string;
  title: string;
  metric: string;
  metricLabel: string;
  summary: string;
  tags: string[];
  gradient: string;
}

/** Evidence-based achievements, presented as premium story cards. */
export const achievements: Achievement[] = [
  {
    slug: "rdb-auterion-tot",
    partner: "Government of Rwanda × Auterion",
    title: "Training of Trainers Programme",
    metric: "40",
    metricLabel: "Professionals Trained",
    summary:
      "Under an MoU between the Rwanda Development Board and Auterion Ltd, the Hub delivered a Training-of-Trainers programme for University of Rwanda faculty, students and stakeholder institutions.",
    tags: ["Government MoU", "Auterion", "Capacity Building"],
    gradient: "from-deepblue-700 via-deepblue-800 to-deepblue-950",
  },
  {
    slug: "giz-partnership",
    partner: "GIZ Partnership",
    title: "Drone Technology Graduates",
    metric: "62",
    metricLabel: "Professionals Graduated",
    summary:
      "Through collaboration with GIZ, the Hub graduated an additional cohort of professionals in applied drone technology, expanding Rwanda's autonomous-systems workforce.",
    tags: ["GIZ", "Skills Development", "Workforce"],
    gradient: "from-deepblue-800 via-deepblue-900 to-navy",
  },
];
