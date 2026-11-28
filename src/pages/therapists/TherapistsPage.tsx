import { useLayoutEffect, useRef, type RefObject } from "react";
import PageIntro from "../../components/sections/PageIntro";
import TherapistCard from "../../components/sections/TherapistCard";
import ConsultationCta from "../../components/sections/ConsultationCta";
import WhatsApp from "../../components/icons/WhatsAppIcon";
import usePageMeta from "../../hooks/usePageMeta";
import { site } from "../../data/site";
import { therapists } from "../../data/therapists";
import NoResults from "./components/NoResults";
import "./therapists.css";

/**
 * Lines up the "More details" toggles (and so the closed cards' "Book with …"
 * buttons) across each visual row by giving shorter cards extra space above the
 * toggle. Cards keep their own height, so opening "More details" grows only that
 * card, and its details sit between the toggle and its button.
 */
function useAlignedCardFooters(ref: RefObject<HTMLUListElement | null>) {
  useLayoutEffect(() => {
    const grid = ref.current;
    if (!grid) return;

    const align = () => {
      const items = Array.from(grid.querySelectorAll<HTMLElement>(":scope > .t-card"))
        .map((card) => ({ card, btn: card.querySelector<HTMLElement>(".t-card__toggle") }))
        .filter((x): x is { card: HTMLElement; btn: HTMLElement } => x.btn !== null);

      items.forEach(({ btn }) => (btn.style.marginTop = ""));

      const rows = new Map<number, { btn: HTMLElement; bottom: number }[]>();
      for (const { card, btn } of items) {
        const cardTop = card.getBoundingClientRect().top;
        const key = Math.round(cardTop + window.scrollY);
        const row = rows.get(key) ?? [];
        row.push({ btn, bottom: btn.getBoundingClientRect().bottom - cardTop });
        rows.set(key, row);
      }

      for (const row of rows.values()) {
        const max = Math.max(...row.map((r) => r.bottom));
        row.forEach(({ btn, bottom }) => {
          if (max > bottom) btn.style.marginTop = `${max - bottom}px`;
        });
      }
    };

    align();
    const observer = new ResizeObserver(align);
    observer.observe(grid);
    document.fonts?.ready.then(align);
    return () => observer.disconnect();
  }, [ref]);
}

export default function TherapistsPage() {
  const gridRef = useRef<HTMLUListElement>(null);
  useAlignedCardFooters(gridRef);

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
