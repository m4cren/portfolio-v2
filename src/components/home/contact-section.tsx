import ContactIcon from "@/components/contact-icon";
import CopyEmailButton from "@/components/copy-email-button";
import { contact } from "@/data/contact";

export default function ContactSection() {
  return (
    <section className="section contact contact-panel" id="contact">
      <div className="contact-heading">
        <div className="label">Contact</div>
        <h2>Let&apos;s work together.</h2>
        <p>Open to freelance projects and professional opportunities across software engineering and connected systems.</p>
      </div>
      <div className="contact-directory" aria-label="Professional contact information">
        <div className="contact-entry">
          <a className="contact-entry-link" href={contact.email.href}>
            <ContactIcon icon={contact.email.icon} />
            <span>{contact.email.value}</span>
          </a>
          <CopyEmailButton email={contact.email.value} />
        </div>
        <a className="contact-entry contact-entry-link" href={contact.phone.href}>
          <ContactIcon icon={contact.phone.icon} />
          <span>{contact.phone.value}</span>
        </a>
        {contact.professional.map(item => (
          <a className="contact-entry contact-entry-link" href={item.href} target="_blank" rel="noopener noreferrer" key={item.label}>
            <ContactIcon icon={item.icon} />
            <span>{item.label}</span>
          </a>
        ))}
      </div>
      <div className="contact-socials">
        <span>Socials</span>
        <div className="contact-social-links">
          {contact.socials.map(item => (
            <a className="contact-social-link" href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label} title={item.label} key={item.label}>
              <ContactIcon icon={item.icon} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
