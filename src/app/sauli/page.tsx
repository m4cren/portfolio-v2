import { pageMetadata } from "@/lib/site";
import CaseHero from "@/components/sauli/case-hero";
import CabinetShowcase from "@/components/sauli/cabinet-showcase";
import SystemMetrics from "@/components/sauli/system-metrics";
import ProjectOverview from "@/components/sauli/project-overview";
import EngineeringDisciplines from "@/components/sauli/engineering-disciplines";
import AiIntegration from "@/components/sauli/ai-integration";
import SystemArchitecture from "@/components/sauli/system-architecture";
import SystemWorkflow from "@/components/sauli/system-workflow";
import SoftwareInterfaces from "@/components/sauli/software-interfaces";
import EngineeringDocumentation from "@/components/sauli/engineering-documentation";
import PersonalContribution from "@/components/sauli/personal-contribution";
import ThesisTeam from "@/components/sauli/thesis-team";
import CaseStudyContact from "@/components/sauli/case-study-contact";

export const metadata = pageMetadata("SAULI — Computer Engineering Thesis", "Secured Automated Unit for Lost Items (SAULI): a Computer Engineering thesis integrating AI-assisted item recognition, secure storage, embedded systems and IoT.", "/sauli");

export default function SauliPage() {
  return (
    <main className="wrap" id="sauliPage">
      <CaseHero />
      <CabinetShowcase />
      <SystemMetrics />
      <ProjectOverview />
      <EngineeringDisciplines />
      <AiIntegration />
      <SystemArchitecture />
      <SystemWorkflow />
      <SoftwareInterfaces />
      <EngineeringDocumentation />
      <PersonalContribution />
      <ThesisTeam />
      <CaseStudyContact />
    </main>
  );
}
