import { Link } from "react-router-dom";
import PageIntro from "../../components/sections/PageIntro";
import usePageMeta from "../../hooks/usePageMeta";
import { grievanceContact, site } from "../../data/site";
import "./legal.css";

/*
 * DRAFT privacy policy written for India's Digital Personal Data Protection Act 2023
 * and DPDP Rules 2025. It must be reviewed by a lawyer before the site is promoted,
 * and updated whenever a new service (for example a form service) handles visitor data.
 */
export default function PrivacyPage() {
  usePageMeta({
    title: "Privacy policy",
    description:
      "How Psylume uses the details you share when you book a consultation or contact us, who sees them, how long we keep them and how to withdraw consent.",
  });

  const mail = <a href={`mailto:${site.grievance.email}`}>{site.grievance.email}</a>;

  return (
    <>
      <PageIntro
        title="Privacy policy"
        lead="What we collect when you book or contact us, why we need it, who sees it, and how you can change your mind."
      />

      <section className="section section--tight">
        <div className="container legal">
          <p className="fine-print">Last updated {site.privacyUpdated}</p>

          <h2>Who we are</h2>
          <p>
            Psylume ({site.address.join(", ")}) is a psychotherapy consultation platform. We decide
            how your details are used, which makes us the “Data Fiduciary” under India’s Digital
            Personal Data Protection Act, 2023.
          </p>

          <h2>What we collect</h2>
          <p>We only ask for what we need to arrange your consultation or answer your message.</p>
          <ul>
            <li>
              <strong>Booking form:</strong> your name, phone number and email address; the
              therapist you prefer; the kind of help you are looking for (chosen from a list);
              your preferred date and time; and an optional short message.
            </li>
            <li>
              <strong>Contact form:</strong> your name and email address, the topic and your
              message.
            </li>
            <li>
              <strong>WhatsApp:</strong> when you message us, we also see your WhatsApp number,
              profile name and anything you send in the chat.
            </li>
          </ul>
          <p>
            Please don’t share a detailed medical or personal history in the forms. Your therapist
            will talk this through with you in your session.
          </p>

          <h2>Why we use it</h2>
          <ul>
            <li>To arrange your consultation and match you with a therapist.</li>
            <li>To schedule, confirm or change your sessions.</li>
            <li>To reply to your questions.</li>
          </ul>
          <p>
            We do not sell your details, use them for advertising or share them with anyone for
            their own marketing.
          </p>

          <h2>How your details reach us</h2>
          <p>
            Our website does not store what you type into its forms. When you press send, the form
            opens WhatsApp on your own device with your details written into a message. Nothing
            reaches us until you send that message yourself.
          </p>
          <p>
            WhatsApp is run by Meta Platforms. It carries your message to us under its own terms
            and{" "}
            <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
              privacy policy
            </a>
            . If you email us, your email provider and ours carry the message.
          </p>

          <h2>Who sees your details</h2>
          <p>
            Only the Psylume team member who arranges bookings and the therapist you are booked
            with. Our therapists keep what you share in sessions confidential, within the limits
            of their professional and legal duties.
          </p>

          <h2>How long we keep them</h2>
          <p>
            We keep booking and contact messages only for as long as we need them to arrange and
            provide your sessions, and to meet any legal duty to keep records. After that we
            delete them. You can ask us to delete them sooner at any time.
          </p>

          <h2>Under 18?</h2>
          <p>
            If you are under 18, a parent or legal guardian must book for you and give consent on
            your behalf. We may ask to confirm this before your first session.
          </p>

          <h2>Your rights and choices</h2>
          <p>You can ask us at any time to:</p>
          <ul>
            <li>tell you what details we hold about you and how we use them;</li>
            <li>correct, complete or update your details;</li>
            <li>delete your details;</li>
            <li>withdraw your consent (this stops future use, but not use that already happened);</li>
            <li>name someone to act for you if you are unable to.</li>
          </ul>
          <p>
            Email {mail} or message us on WhatsApp at {site.whatsapp.display}. Withdrawing consent
            is as easy as giving it, and we will tell you if it means we can no longer arrange your
            sessions.
          </p>

          <h2>Questions and complaints</h2>
          <p>
            Contact {grievanceContact} at {mail}. We will reply as soon as we can, and within the
            time the law requires. If you are not satisfied with our answer, you can complain to
            the Data Protection Board of India.
          </p>

          <h2>This website</h2>
          <p>
            The site does not use advertising or tracking cookies. Our hosting provider keeps
            standard technical logs (such as your IP address and browser type) to run the site
            securely, and Google Fonts supplies one of our fonts.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            If we change how we use your details, we will update this page and the date at the
            top. See also our <Link to="/contact">contact page</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
