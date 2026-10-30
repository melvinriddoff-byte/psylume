import PageIntro from "../../components/sections/PageIntro";
import TherapistCard from "../../components/sections/TherapistCard";
import ConsultationCta from "../../components/sections/ConsultationCta";
import WhatsApp from "../../components/icons/WhatsAppIcon";
import usePageMeta from "../../hooks/usePageMeta";
import { site } from "../../data/site";
import { therapists } from "../../data/therapists";
import NoResults from "./components/NoResults";
import "./therapists.css";

export default function TherapistsPage() {
  usePageMeta({
    title: "Find a therapist",
    description: "Meet the Psylume therapists, read a little about how they work, then book a session online.",
  });

  return (
    <>
      <PageIntro
        title="Find a therapist who fits"
        lead={
          <>
            Read a little about each therapist, then book a session. Not sure? Connect with us to
            find right therapist.{" "}
            <a href={site.whatsapp.bookingUrl} className="text-link" target="_blank" rel="noopener noreferrer">
              Help me find a therapist
              <span className="sr-only"> on WhatsApp</span>
              <WhatsApp aria-hidden="true" size={18} />
            </a>
          </>
        }
      />

      <section className="section section--tight" aria-label="Therapists">
        <div className="container">
          {therapists.length > 0 ? (
            <ul className="therapist-grid">
              {therapists.map((t) => (
                <TherapistCard key={t.id} therapist={t} />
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
