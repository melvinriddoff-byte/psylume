import type { ConcernId } from "./site";
import jazbiyaPhoto from "../images/jez.webp";
import najihPhoto from "../images/najih.webp";

/**
 * PLACEHOLDER CONTENT.
 * These practitioners are fictional. Replace names, credentials, approaches
 * and languages with real, verified information before the site goes live.
 */

export type Mode = "online" | "in-person";
export type Tone = "coral" | "mauve" | "indigo" | "peach";

export interface Therapist {
  id: string;
  name: string;
  initials: string;
  /** Portrait photo; the initials show when there is none. */
  photo?: string;
  /** Optional line shown under the name. */
  role?: string;
  /** One or two lines shown on the card. */
  summary: string;
  /** Longer text shown under "More details", one entry per paragraph. */
  approach: string[];
  /** Optional areas of expertise shown as buttons on the card, in place of concerns. */
  expertise?: string[];
  concerns: ConcernId[];
  modes: Mode[];
  languages: string[];
  /** Session fee in rupees. */
  fee: number;
  tone: Tone;
}

export const modeLabels: Record<Mode, string> = {
  online: "Online",
  "in-person": "In person",
};

export const therapists: Therapist[] = [
  {
    id: "jazbiya",
    name: "Jazbiya K K",
    initials: "J",
    photo: jazbiyaPhoto,
    role: "Consultant Psychologist",
    summary:
      "Jazbiya K K is a Consultant Psychologist with an M.Sc. in Applied Psychology and training in CBT, DBT & MBSRT. With experience in clinical settings, she adopts an evidence-based and client-centered approach to understanding psychological concerns and supporting emotional well-being. She provides a safe, compassionate, and non-judgmental space where clients can explore their concerns, develop self-awareness, strengthen coping strategies, and work toward meaningful and lasting positive change.",
    approach: [
      "She works with concerns such as stress, anxiety, depression, OCD, relationship difficulties, and behavioral concerns. Her professional background includes training in psychometric assessments, internships across diverse clinical settings, and hands-on experience in life skills training.",
      "With a compassionate and client-centered approach, she supports individuals in managing emotional and behavioral challenges, navigating relationship difficulties, developing healthier coping strategies, and building emotional resilience. She is committed to helping clients work toward greater self-awareness, personal growth, and overall psychological well-being.",
    ],
    expertise: [
      "Stress & Emotional Difficulties",
      "Anxiety",
      "Depression",
      "Overthinking",
      "Relationship Concerns",
      "Career Guidance",
      "Adolescence Counselling",
      "Sleep Issues",
    ],
    concerns: ["anxiety", "burnout"],
    modes: ["online"],
    fee: 1200,
    languages: ["English", "Malayalam"],
    tone: "coral",
  },
  {
    id: "najih",
    name: "Najih Abdul",
    initials: "N",
    photo: najihPhoto,
    role: "Consultant Psychologist",
    summary:
      "Najih Abdul Nazer is a Counseling Psychologist trained in CBT, SFBT, EFT, ACT, and DBT. With experience across clinics, hospitals, and organizations, he provides a compassionate, client-centered, and evidence-based approach to therapy. He supports individuals dealing with anxiety, depression, stress, trauma, OCD, phobias, relationship concerns, and personal growth, helping them build resilience and emotional well-being.",
    approach: [
      "His therapeutic approach is rooted in empathy, respect, and evidence-based practice. He provides a non-judgmental, client-centered space where individuals feel heard, understood, and empowered to build resilience, emotional flexibility, and lasting personal growth.",
      "Using an integrative and culturally sensitive approach, he helps clients understand their thoughts, emotions, and behaviors while developing self-awareness, acceptance, and healthier coping strategies.",
      "His areas of expertise include anxiety, panic attacks, depression, stress, burnout, trauma, grief, OCD, phobias, emotional regulation, self-esteem, relationship and family concerns, marital difficulties, workplace stress, academic challenges, adolescent and young adult mental health, postpartum concerns, parenting support, adjustment difficulties, personality-related concerns, communication, conflict resolution, mindfulness, and personal growth. He also emphasizes preventive mental health care and overall emotional well-being.",
    ],
    expertise: [
      "Anxiety",
      "Depression",
      "Relationship issues",
      "Low mood",
      "ADHD",
      "Stress & burnout",
      "Adjustment issues",
      "Behavioural issues",
    ],
    concerns: ["mood", "self-worth"],
    modes: ["online"],
    fee: 1200,
    languages: ["English", "Malayalam", "Hindi"],
    tone: "indigo",
  },
  {
    id: "jinshana",
    name: "Jinshana P. A.",
    initials: "J",
    // photo: add a portrait here later; the initials show until then.
    role: "Psychologist | Psychotherapist | CBT Practitioner | Personality Disorder",
    summary:
      "Jinshana P. A. is a Psychologist and Psychotherapist with a Master’s degree in Psychology and professional experience since 2022, working across hospitals, clinics, organisations, colleges and schools. She follows an integrative, client-centred approach, primarily incorporating Cognitive Behavioural Therapy (CBT) and Person-Centred Therapy.",
    approach: [
      "Her areas of special interest include personality-related difficulties, emotional dysregulation, sexual and intimacy-related concerns, couple and relationship therapy. She also works with anxiety, depression, mood difficulties, OCD, OCPD, panic attacks, stress, burnout, trauma-related concerns, pregnancy and postpartum challenges, parenting issues, attachment difficulties and self-esteem concerns.",
      "Her therapeutic interventions include CBT, Person-Centred Therapy, DBT-informed skills, ACT-based techniques, Solution-Focused Brief Therapy, psychoeducation and mindfulness-based strategies.",
      "She believes in creating a safe, empathetic and non-judgmental space where individuals feel heard and understood, helping them develop emotional resilience, healthier coping strategies and meaningful personal growth.",
    ],
    expertise: [
      "Personality Difficulties",
      "Emotional Dysregulation",
      "Intimacy Concerns",
      "Couple & Relationship Therapy",
      "Anxiety",
      "Depression",
      "OCD & OCPD",
      "Postpartum Challenges",
    ],
    concerns: ["relationships", "mood"],
    modes: ["online"],
    fee: 1200,
    languages: ["English", "Malayalam", "Hindi"],
    tone: "mauve",
  },
];

export function findTherapist(id: string | null): Therapist | undefined {
  return therapists.find((t) => t.id === id);
}
