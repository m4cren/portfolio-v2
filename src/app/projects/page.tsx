import ProjectList from "@/components/projects/project-list";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Projects", "Selected engineering and software projects by Rainier Reyes.", "/projects");

export default function ProjectsPage() { return <ProjectList />; }
