import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import PageIntro from "../../components/sections/PageIntro";
import TherapistCard from "../../components/sections/TherapistCard";
import ConsultationCta from "../../components/sections/ConsultationCta";
import WhatsApp from "../../components/icons/WhatsAppIcon";
import usePageMeta from "../../hooks/usePageMeta";
import useAlignedCardFooters from "../../hooks/useAlignedCardFooters";
import { site } from "../../data/site";
import { therapists } from "../../data/therapists";
import NoResults from "./components/NoResults";
import "./therapists.css";

export default function TherapistsPage() {
  const gridRef = useRef<HTMLUListElement>(null);
  useAlignedCardFooters(gridRef);

  // Arriving from a home page "More details" link (#therapist-<id>): open that card and bring it into view.
  const { hash } = useLocation();
  const openId = hash.startsWith("#therapist-") ? hash.slice("#therapist-".length) : null;
  useEffect(() => {
    if (!openId) return;
    const card = document.getElementById(`therapist-${openId}`);
    if (!card) return;
    // scroll-margin-top on the card keeps it clear of the sticky header
    const frame = requestAnimationFrame(() => card.scrollIntoView({ block: "start", behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, [openId]);

  usePageMeta({
    title: "Find a therapist",
    description: "Meet the Psylume therapists, read a little about how they work, then book a session online.",
  });

  return (
    <>
      <PageIntro
        title="Find a therapist who fits"
        lead="Read a little about each therapist, then book a session. Not sure? Connect with us to find right therapist."
      >
        <a href={site.whatsapp.bookingUrl} className="text-link" target="_blank" rel="noopener noreferrer">
          <WhatsApp aria-hidden="true" size={18} />
          Help me find a therapist
          <span className="sr-only"> on WhatsApp</span>
        </a>
      </PageIntro>

      <section className="section section--tight" aria-label="Therapists">
        <div className="container">
          {therapists.length > 0 ? (
            <ul ref={gridRef} className="therapist-grid therapist-grid--compact">
              {therapists.map((t) => (
                <TherapistCard key={t.id} therapist={t} defaultOpen={openId === t.id} />
              ))}
            </ul>
          ) : (
            <NoResults />
          )}
        </div>
      </section>

      <ConsultationCta
        id="therapists-cta-title"
        title="Meet the people behind Psylume."
        lead="Get to know our therapists, or book a consultation when you are ready."
      />
    </>
  );
}
