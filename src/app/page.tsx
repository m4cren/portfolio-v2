import { site } from "@/lib/site";
import { contact } from "@/data/contact";
import Hero from "@/components/home/hero";
import SelectedWork from "@/components/home/selected-work";
import Capabilities from "@/components/home/capabilities";
import Background from "@/components/home/background";
import Toolkit from "@/components/home/toolkit";
import ContactSection from "@/components/home/contact-section";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: site.url,
    mainEntity: {
      "@type": "Person",
      name: site.fullName,
      url: site.url,
      email: contact.email.href,
      telephone: contact.phone.value,
      sameAs: [...contact.professional.map(item => item.href), ...contact.socials.map(item => item.href)],
      jobTitle: "Software Developer",
      description: site.description,
      affiliation: { "@type": "CollegeOrUniversity", name: "Laguna State Polytechnic University – San Pablo City Campus" },
    },
  };
  return (
    <main className="wrap" id="homePage">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Hero />
      <SelectedWork />
      <Capabilities />
      <Background />
      <Toolkit />
      <ContactSection />
    </main>
  );
}
