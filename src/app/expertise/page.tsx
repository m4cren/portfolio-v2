import { pageMetadata } from "@/lib/site";
import ExpertiseHero from "@/components/expertise/expertise-hero";
import IntegratedStudy from "@/components/expertise/integrated-study";
import ServiceDetails from "@/components/expertise/service-details";
import CaseStudyLink from "@/components/expertise/case-study-link";
import ExpertiseContact from "@/components/expertise/expertise-contact";

export const metadata = pageMetadata("Expertise", "Software engineering, AI integration, embedded systems, IoT, electronics and systems integration services.", "/expertise");

export default function ExpertisePage() {
  return (
    <main className="wrap cap-dark cap-page" id="expertisePage">
      <ExpertiseHero />
      <IntegratedStudy />
      <ServiceDetails />
      <CaseStudyLink />
      <ExpertiseContact />
    </main>
  );
}
