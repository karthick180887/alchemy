// Company facts used across the site.
// Source: alchemylearnsoft.com (Home, About Us, Contact Us, FAQ), Dec 2026.
// Lines marked REVIEW are drafts or conflicts that need a decision from the business.

export const site = {
  name: "Alchemy Learnsoft",
  tagline: "getting IT done",
  url: "https://www.alchemylearnsoft.com",
  // REVIEW: reworded for corporate-only positioning. The live site said "empowers professionals …
  // that drive skills, growth, and career success".
  description:
    "Alchemy Learnsoft partners with enterprises to deliver industry-aligned corporate training that builds workforce skills and drives business results.",
  address: {
    lines: [
      "4th Floor, Padmavathi Complex #2, 80 Feet Road",
      "Opp NGV Indoor Stadium (Above Cherry Pick)",
      "Koramangala 8th Block",
      "Bangalore – 560095",
    ],
    mapsQuery:
      "Padmavathi Complex 80 Feet Road Koramangala 8th Block Bangalore 560095",
  },
  // REVIEW: the live site shows only a placeholder email (support@example.com) and no phone.
  // Fill these in and they will appear in the header, footer and contact page.
  email: "" as string,
  phone: "" as string,
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61577751149373",
  },
  regions: ["India", "United States", "EMEA", "Japan", "Singapore", "UAE"],
} as const;

// REVIEW: the live site disagrees with itself. Home says "400+ global enterprises";
// About says "120+ clients", "500+ employees", "established in 2000", "eight offices".
// The values below follow the About page; change them in one place here.
export const stats = [
  { value: "20+", label: "Years delivering corporate learning" },
  { value: "120+", label: "Enterprise clients" },
  { value: "500+", label: "People across our teams" },
  { value: "6", label: "Regions with multilingual delivery" },
] as const;

export const services = [
  {
    slug: "technical-cloud-training",
    title: "Technical & Cloud Training",
    // REVIEW: service descriptions are drafts; the live site lists titles only.
    body: "Role-based programs in cloud, networking, cybersecurity, data, AI and DevOps, aligned to OEM certification tracks and backed by hands-on labs.",
    image: "/images/pages/service-technical-cloud-training.jpg",
  },
  {
    slug: "professional-leadership-development",
    title: "Professional & Leadership Development",
    body: "Leadership, management and professional-skills programs that help managers and teams lead change and deliver results.",
    image: "/images/pages/service-professional-leadership-development.jpg",
  },
  {
    slug: "talent-transformation-deployment",
    title: "Talent Transformation & Deployment",
    body: "Reskilling and onboarding programs that take new hires and existing staff to project-ready, mapped to the roles you need to fill.",
    image: "/images/pages/service-talent-transformation-deployment.jpg",
  },
  {
    slug: "learning-strategy-consulting",
    title: "Learning Strategy & Consulting",
    body: "Competency frameworks, skill-gap assessments and learning roadmaps designed around your job roles and business goals.",
    image: "/images/pages/service-learning-strategy-consulting.jpg",
  },
  {
    slug: "digital-learning-solutions",
    title: "Digital Learning Solutions",
    body: "On-demand learning resources, content creation and learning subscriptions that extend instructor-led programs.",
    image: "/images/pages/service-digital-learning-solutions.jpg",
  },
  {
    slug: "global-delivery-support",
    title: "Global Delivery & Support",
    body: "Onsite and virtual delivery across India, the US, EMEA, Japan, Singapore and the UAE, with infrastructure and lab support.",
    image: "/images/pages/service-global-delivery-support.jpg",
  },
] as const;

// From the live homepage "Why Choose Alchemy Learn Soft" section.
export const reasons = [
  {
    title: "Two decades of delivery",
    body: "20+ years of combined experience delivering corporate learning programs across industries and technologies.",
  },
  {
    title: "Global, multilingual reach",
    body: "Presence across India, the US, EMEA, Japan, Singapore, and the UAE with multilingual delivery capability.",
  },
  {
    title: "Hands-on by design",
    body: "AI-proctored virtual labs, blended learning models, and real-world simulations for hands-on mastery.",
  },
  {
    title: "Certified experts",
    body: "A global pool of certified experts ensuring industry-aligned, high-quality instruction.",
  },
  {
    title: "Measured outcomes",
    body: "Learning outcomes backed by data, analytics, and continuous improvement.",
  },
  {
    title: "Trusted by enterprises",
    body: "A preferred training partner for global enterprises and technology leaders.",
  },
] as const;

// From the live FAQ and About page.
export const deliveryModels = [
  {
    title: "Instructor-led (ILT)",
    body: "Onsite classroom programs at your premises or ours.",
  },
  {
    title: "Virtual instructor-led (VILT)",
    body: "Live online classes with the same trainers and labs.",
  },
  {
    title: "Blended learning",
    body: "Live sessions combined with on-demand resources and cloud labs.",
  },
  {
    title: "Certification preparation",
    body: "Exam-aligned programs with practice tests and mock exams.",
  },
] as const;

export const industries = [
  "Technology",
  "Telecom",
  "Banking",
  "Healthcare",
  "Manufacturing",
  "Retail",
  "Education",
] as const;

// ---------- Trust sections (homepage) ----------
// Each section stays hidden until it has entries. Only add logos and quotes you have
// permission to use. Put logo files in /public/logos/ and reference them as "/logos/name.svg".

// REVIEW: official partner logos (e.g. { name: "Microsoft", logo: "/logos/microsoft.svg" }).
// While empty, the partner section shows technology names as text tiles instead.
export const partnerLogos: { name: string; logo: string }[] = [];

// REVIEW: client logos, with each client's permission.
export const clientLogos: { name: string; logo: string }[] = [];

// REVIEW: real client testimonials, with permission. The live site only has theme placeholders.
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [];

// REVIEW: awards and recognitions, if any.
export const awards: { title: string; detail?: string }[] = [];

// Offices and delivery regions (About page: "eight offices — Bangalore, Delhi, Chennai,
// Hyderabad, Mumbai, etc." and Home: presence across these regions).
export const locations = [
  { region: "India", detail: "Bangalore (HQ) · Delhi · Chennai · Hyderabad · Mumbai", flag: "🇮🇳" },
  { region: "United States", detail: "Delivery & client support", flag: "🇺🇸" },
  { region: "UAE", detail: "Delivery & client support", flag: "🇦🇪" },
  { region: "Singapore", detail: "Delivery & client support", flag: "🇸🇬" },
  { region: "Japan", detail: "Delivery & client support", flag: "🇯🇵" },
  { region: "EMEA", detail: "Delivery across Europe & Middle East", flag: "🌍" },
] as const;

// From the live homepage FAQ (first answer edited for corporate-only positioning), plus one new question.
export const faqs = [
  {
    q: "What does Alchemy Learnsoft specialize in?",
    a: "Alchemy Learnsoft is a global corporate learning solutions provider offering role-based training in Cloud, Networking, Cybersecurity, AI, Data, DevOps, and Leadership Skills. We focus on helping enterprises build future-ready workforce capabilities.",
  },
  {
    // REVIEW: new question added for the corporate-only model.
    q: "Do you train individual learners?",
    a: "No. We work exclusively with organizations, delivering private programs for corporate teams. Every engagement is scoped to your roles, technology stack and timelines.",
  },
  {
    q: "How are your training programs delivered?",
    a: "We offer multiple delivery models — Instructor-Led (ILT), Virtual Instructor-Led (VILT), and Blended Learning — supported by AI-proctored labs, cloud-based environments, and multilingual trainers to ensure flexibility and engagement.",
  },
  {
    q: "Do you provide customized training for organizations?",
    a: "Yes. Every enterprise program is customized to job roles, business goals, and skill matrices. We also design competency frameworks and learning roadmaps for workforce transformation.",
  },
  {
    q: "What industries do you serve?",
    a: "We work with leading clients across Technology, Telecom, Banking, Healthcare, Manufacturing, Retail, and Education — delivering both technical and professional development programs.",
  },
  {
    q: "What makes Alchemy Learnsoft different from other training providers?",
    a: "Our strength lies in our global delivery model, certified instructor network, advanced cloud labs, and measurable learning outcomes. We combine innovation, analytics, and personalized learning to create lasting skill impact.",
  },
  {
    q: "How can we partner with Alchemy Learnsoft?",
    a: "You can reach out through our Contact page or request a custom training consultation. Our team will assess your needs and propose a tailored learning engagement plan.",
  },
] as const;
