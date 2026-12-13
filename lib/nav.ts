export const labSections = [
  {
    href: "/",
    index: "01",
    title: "Overview",
    short: "Overview",
    titleAr: "نظرة عامة",
    summary: "A design system for The ENTERTAINER.",
    status: "ready",
  },
  {
    href: "/audit",
    index: "02",
    title: "Audit",
    short: "Audit",
    titleAr: "التدقيق",
    summary: "The public site, and the app screens I opened.",
    status: "ready",
  },
  {
    href: "/foundations",
    index: "03",
    title: "Foundations",
    short: "Foundations",
    titleAr: "الأسس",
    summary: "Colour, type and space.",
    status: "ready",
  },
  {
    href: "/components",
    index: "04",
    title: "Components",
    short: "Components",
    titleAr: "المكوّنات",
    summary: "Five components.",
    status: "ready",
  },
  {
    href: "/platform",
    index: "05",
    title: "Platforms",
    short: "Platforms",
    titleAr: "المنصات",
    summary: "Web, iOS and Android.",
    status: "ready",
  },
  {
    href: "/motion",
    index: "06",
    title: "Motion",
    short: "Motion",
    titleAr: "الحركة",
    summary: "Motion fades. GSAP moves.",
    status: "ready",
  },
  {
    href: "/journey",
    index: "07",
    title: "Journey",
    short: "Journey",
    titleAr: "الرحلة",
    summary: "A proposed path.",
    status: "ready",
  },
  {
    href: "/approach",
    index: "08",
    title: "About",
    short: "About",
    titleAr: "عن العمل",
    summary: "Who built this.",
    status: "ready",
  },
] as const;

export type LabHref = (typeof labSections)[number]["href"];
export type SectionStatus = (typeof labSections)[number]["status"];

export const statusCopy = {
  ready: { en: "Ready", ar: "جاهز" },
  waiting: { en: "Waiting", ar: "بانتظار المادة" },
  later: { en: "Not started", ar: "لم يبدأ" },
} as const;
