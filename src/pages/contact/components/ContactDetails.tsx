import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import LinkedIn from "../../../components/icons/LinkedInIcon";
import WhatsApp from "../../../components/icons/WhatsAppIcon";
import { site } from "../../../data/site";

// Links set to null in site.ts are left out.
const socials = [
  { label: "Instagram", url: site.instagram.url, Icon: Instagram },
  { label: "Facebook", url: site.facebook.url, Icon: Facebook },
  { label: "LinkedIn", url: site.linkedin.url, Icon: LinkedIn },
].filter((s): s is typeof s & { url: string } => Boolean(s.url));

/** Email, phone, WhatsApp, clinic address and social links. */
export default function ContactDetails() {
  return (
    <aside className="contact__details" aria-labelledby="details-title">
      <h2 id="details-title" className="display-3">
        Other ways to reach us
      </h2>
      <ul className="details">
        <li>
          <Mail aria-hidden="true" size={22} />
          <div>
            <p className="details__label">Email</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </li>
        <li>
          <Phone aria-hidden="true" size={22} />
          <div>
            <p className="details__label">Phone</p>
            <a href={site.phone.href}>{site.phone.display}</a>
          </div>
        </li>
        <li>
          <WhatsApp aria-hidden="true" size={22} />
          <div>
            <p className="details__label">WhatsApp</p>
            <a href={site.whatsapp.bookingUrl} target="_blank" rel="noopener noreferrer">
              {site.whatsapp.display}
              <span className="sr-only"> (opens WhatsApp)</span>
            </a>
          </div>
        </li>
        <li>
          <MapPin aria-hidden="true" size={22} />
          <div>
            <p className="details__label">Clinic</p>
            <address>
              {site.address.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </address>
          </div>
        </li>
      </ul>

      <ul className="contact__social" aria-label="Psylume on social media">
        {socials.map(({ label, url, Icon }) => (
          <li key={label}>
            <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
              <Icon aria-hidden="true" size={20} />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
