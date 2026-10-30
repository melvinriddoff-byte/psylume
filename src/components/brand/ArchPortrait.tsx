import type { Tone } from "../../data/therapists";
import Star from "./Star";
import "./ArchPortrait.css";

interface ArchPortraitProps {
  initials: string;
  tone: Tone;
  /** Photo shown inside the arch in place of the initials. */
  photo?: string;
  className?: string;
}

/** Arch-shaped portrait: the photo when there is one, otherwise initials and a star. */
export default function ArchPortrait({ initials, tone, photo, className = "" }: ArchPortraitProps) {
  return (
    <div className={`portrait portrait--${tone} ${className}`.trim()} aria-hidden="true">
      {photo ? (
        <img className="portrait__photo" src={photo} alt="" width={600} height={750} loading="lazy" />
      ) : (
        <>
          <span className="portrait__initials">{initials}</span>
          <Star className="portrait__star" />
        </>
      )}
    </div>
  );
}
