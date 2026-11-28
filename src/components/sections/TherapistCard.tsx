import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronRight, Video } from "lucide-react";
import ArchPortrait from "../brand/ArchPortrait";
import WhatsApp from "../icons/WhatsAppIcon";
import { concerns, site, type ConcernId } from "../../data/site";
import type { Therapist } from "../../data/therapists";
import "./TherapistCard.css";

/** WhatsApp chat with the booking number, naming the therapist in the message. */
const whatsappBooking = (name: string) =>
  `${site.whatsapp.url}?text=${encodeURIComponent(`Hi Psylume, I’d like to book a consultation with ${name}.`)}`;

const concernName = (id: ConcernId) => concerns.find((c) => c.id === id)?.name ?? id;

interface TherapistCardProps {
  therapist: Therapist;
  /** Start with "More details" open. */
  defaultOpen?: boolean;
  /** Make "More details" a link to this page instead of opening the details in place. */
  detailsHref?: string;
}

export default function TherapistCard({ therapist: t, defaultOpen = false, detailsHref }: TherapistCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <li className="t-card" id={`therapist-${t.id}`}>
      <ArchPortrait initials={t.initials} tone={t.tone} photo={t.photo} />
      <div className="t-card__body">
        <h2 className="t-card__name">{t.name}</h2>
        {t.role ? <p className="t-card__role">{t.role}</p> : null}
        <p className="t-card__summary">{t.summary}</p>

        <ul className="tag-list" aria-label="Works with">
          {(t.expertise ?? t.concerns.map(concernName)).map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>

        <p className="mode-list">
          <span>
            <Video aria-hidden="true" size={16} />
            Online
          </span>
          <span className="t-card__fee">₹{t.fee} per session</span>
        </p>

        {detailsHref ? (
          <Link to={detailsHref} className="t-card__toggle">
            More details
            <span className="sr-only"> about {t.name}</span>
            <ChevronRight aria-hidden="true" size={16} />
          </Link>
        ) : (
          <>
            <button
              type="button"
              className="t-card__toggle"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((v) => !v)}
            >
              More details
              <ChevronDown aria-hidden="true" size={16} />
            </button>

            <div id={panelId} className="t-card__more" hidden={!open}>
              {t.approach.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <p className="t-card__langs">Speaks {t.languages.join(", ")}</p>
            </div>
          </>
        )}

        <a
          href={whatsappBooking(t.name)}
          className="btn btn--primary btn--small"
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsApp aria-hidden="true" size={18} />
          Book with {t.name}
          <span className="sr-only"> on WhatsApp</span>
        </a>
      </div>
    </li>
  );
}
