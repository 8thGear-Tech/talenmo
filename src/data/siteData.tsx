import type { NavItem, StatItem, ServiceCard, WhyChooseItem, IndustryItem, FooterSection } from "@/src/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const STATS: StatItem[] = [
  {
    icon: "N",
    title: "Affordable Prices",
    description: "Quality talent solutions tailored to your budget.",
  },
  {
    icon: "team",
    title: "Expert Team",
    description: "A skilled team committed to delivering the right talent solutions.",
  },
  {
    icon: "leaf",
    title: "Sustainable Practices",
    description: "Talent solutions designed for long-term growth and impact.",
  },
  {
    icon: "focus",
    title: "Customer Focus",
    description: "Putting your business needs at the heart of everything we do.",
  },
];

export const SERVICES: ServiceCard[] = [
  {
    title: "Permanent Recruitment",
    description: "Find the right long-term talent for your team.",
  },
  {
    title: "Contract & Temporary Staffing",
    description: "Flexible staffing for short-term or project needs.",
  },
  {
    title: "Graduate Recruitment",
    description: "Place promising graduates to build your future workforce.",
  },
];

export const WHY_CHOOSE: WhyChooseItem[] = [
  { text: "Industry-experienced recruiters" },
  { text: "Fast and reliable hiring process" },
  { text: "Quality-driven talent screening" },
  { text: "Confidential and ethical recruitment" },
  { text: "Tailored solutions for every client" },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    icon: "finance",
    title: "Finance & Accounting",
    description:
      "We connect organizations with highly skilled finance and accounting professionals who ensure financial accuracy, compliance, and strategic decision-making. From entry-level roles to senior leadership, we talent pool supports business growth and financial stability.",
  },
  {
    icon: "tech",
    title: "IT & Technology",
    description:
      "Our IT and technology experts help organizations stay competitive through modern software solutions, secure infrastructure, and data-driven systems. We source talent with strong technical expertise and problem-solving skills.",
  },
  {
    icon: "health",
    title: "Healthcare",
    description:
      "Our healthcare specialists help organizations maintain high standards of care, safety, and compliance. We source professionals with the right clinical expertise, certifications, and patient-centered approach.",
  },
  {
    icon: "admin",
    title: "Administration",
    description:
      "Our administrative professionals support business operations through effective coordination, documentation, and communication. We source talent with strong organizational skills, attention to detail, and professionalism.",
  },
  {
    icon: "sales",
    title: "Sales & Marketing",
    description:
      "We connect businesses with high-performing sales and marketing professionals who drive revenue growth, build strong brands, and expand market reach across industries.",
  },
  {
    icon: "creative",
    title: "Creative & Digital Media",
    description:
      "We help SMEs recruit and hire creative and digital professionals such as social media managers, content creators, graphic designers, and digital marketers who strengthen their brand presence and support business growth.",
  },
];

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Permanent Recruitment", href: "/services#permanent" },
      { label: "Contract & Temporary Staffing", href: "/services#contract" },
      { label: "Graduate Recruitment", href: "/services#graduate" },
    ],
  },
];