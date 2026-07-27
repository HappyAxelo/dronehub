export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const impactStats: Stat[] = [
  { value: 100, suffix: "+", label: "Drone Missions Flown" },
  { value: 102, suffix: "+", label: "Professionals Graduated" },
  { value: 40, suffix: "", label: "Trainers Trained (ToT)" },
  { value: 20, suffix: "+", label: "Research Projects" },
  { value: 10, suffix: "+", label: "Industry Partners" },
  { value: 5, suffix: "+", label: "Countries Collaborating" },
];
