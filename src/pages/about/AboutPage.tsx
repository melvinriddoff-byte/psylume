import PageIntro from "../../components/sections/PageIntro";
import ConsultationCta from "../../components/sections/ConsultationCta";
import usePageMeta from "../../hooks/usePageMeta";
import WhyWeExistSection from "./sections/WhyWeExistSection";
import HowWeWorkSection from "./sections/HowWeWorkSection";
import ExpectationsSection from "./sections/ExpectationsSection";

export default function AboutPage() {
  usePageMeta({
    title: "About us",
    description:
      "Why Psylume exists, how we match you with the right therapist, and what you can expect: confidential sessions, online or in person, at your pace.",
  });

  return (
    <>
      <PageIntro
        title="About Psylume"
        lead="Psylume is a safe space to be heard, understood, and supported as you navigate life’s emotional, personal, and relationship challenges."
      />
      <WhyWeExistSection />
      <HowWeWorkSection />
      <ExpectationsSection />
      <ConsultationCta
        id="about-cta-title"
        title="Meet the people behind Psylume."
        lead="Get to know our therapists, or book a consultation when you are ready."
      />
    </>
  );
}
