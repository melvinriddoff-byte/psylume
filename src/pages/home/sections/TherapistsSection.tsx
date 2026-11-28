import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import TherapistCard from "../../../components/sections/TherapistCard";
import useAlignedCardFooters from "../../../hooks/useAlignedCardFooters";
import { therapists } from "../../../data/therapists";

/**
 * The first few therapists in the same compact cards as the Therapists page.
 * "More details" takes you to that therapist on the Therapists page, opened.
 */
export default function TherapistsSection() {
  const gridRef = useRef<HTMLUListElement>(null);
  useAlignedCardFooters(gridRef);
  const featured = therapists.slice(0, 3);
  if (featured.length === 0) return null;

  return (
    <section className="section section--tint" aria-labelledby="home-therapists-title">
      <div className="container">
        <div className="section__head">
          <h2 id="home-therapists-title" className="display-2">
            Meet our therapists
          </h2>
          <p className="lead">
            Caring professionals who work online and in person. Find someone whose
            approach and languages suit you.
          </p>
        </div>
        <ul ref={gridRef} className="therapist-grid therapist-grid--compact">
          {featured.map((t) => (
            <TherapistCard key={t.id} therapist={t} detailsHref={`/therapists#therapist-${t.id}`} />
          ))}
        </ul>
        {therapists.length > featured.length ? (
          <p className="home-therapists__more">
            <Link to="/therapists" className="btn btn--secondary">
              See all therapists
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}
