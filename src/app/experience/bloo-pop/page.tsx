import DetailPage from "@/components/projects/detail-page";
import { blooPop } from "@/data/projects";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata("Bloo Pop — Professional Experience", blooPop.description, "/experience/bloo-pop");
export default function ExperiencePage() { return <DetailPage project={blooPop} />; }
