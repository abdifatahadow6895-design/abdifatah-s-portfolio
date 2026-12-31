export type DeploymentStatus = "live" | "pending" | "placeholder";

export interface Deployment {
  id: string;
  name: string;
  url: string;
  urlPlaceholder: boolean;
  hosting: string;
  tech: string[];
  status: DeploymentStatus;
  notes?: string;
}

/** Add real URLs only when an app is actually deployed. `urlPlaceholder: true` shows a clear todo in the UI. */
export const deployments: Deployment[] = [
  {
    id: "portfolio",
    name: "Personal Portfolio Website",
    url: "https://abdifatah-s-portfolio.onrender.com/",
    urlPlaceholder: false,
    hosting: "Render",
    tech: ["React", "TypeScript", "Vite"],
    status: "live",
  },
  {
    id: "dasi-lms",
    name: "DASI Learning Management System",
    url: "https://dasi-students-portal.onrender.com/",
    urlPlaceholder: false,
    hosting: "Render",
    tech: ["React", "TypeScript", "Node.js", "MongoDB"],
    status: "live",
  },
  {
    id: "school",
    name: "School Management System",
    url: "https://mubarak-comprehensive.onrender.com/",
    urlPlaceholder: false,
    hosting: "Render",
    tech: ["React", "TypeScript", "Node.js", "MongoDB"],
    status: "live",
  },
];

export const deploymentStatusLabels: Record<DeploymentStatus, string> = {
  live: "Live",
  pending: "Not yet deployed",
  placeholder: "Information needed",
};