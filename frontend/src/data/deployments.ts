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
    url: "",
    urlPlaceholder: true,
    hosting: "Add hosting platform (e.g. Vercel, Netlify, GitHub Pages)",
    tech: ["React", "TypeScript", "Vite"],
    status: "pending",
    notes: "Replace with your live URL and hosting provider once deployed.",
  },
  {
    id: "dasi-lms",
    name: "DASI Learning Management System",
    url: "",
    urlPlaceholder: true,
    hosting: "Add hosting platform",
    tech: ["React", "Node.js", "MongoDB"],
    status: "pending",
    notes: "Add URL when the LMS is deployed to production.",
  },
  {
    id: "school",
    name: "School Management System",
    url: "",
    urlPlaceholder: true,
    hosting: "Add hosting platform",
    tech: ["React", "Node.js", "MongoDB"],
    status: "pending",
    notes: "Add URL when the school system is deployed.",
  },
];

export const deploymentStatusLabels: Record<DeploymentStatus, string> = {
  live: "Live",
  pending: "Not yet deployed",
  placeholder: "Information needed",
};