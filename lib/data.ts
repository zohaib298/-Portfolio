import type { ComponentType } from "react";
import { Mail } from "lucide-react";
import {
  SiN8N,
  SiAnthropic,
  SiLaravel,
  SiPhp,
  SiMysql,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiGooglechrome,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiInstagram,
} from "react-icons/si";

type Icon = ComponentType<{ className?: string }>;

export type Skill = {
  label: string;
  icon: Icon;
};

export const skills: Skill[] = [
  { label: "n8n", icon: SiN8N },
  { label: "AI agents", icon: SiAnthropic },
  { label: "Laravel", icon: SiLaravel },
  { label: "PHP", icon: SiPhp },
  { label: "MySQL", icon: SiMysql },
  { label: "JavaScript", icon: SiJavascript },
  { label: "TypeScript", icon: SiTypescript },
  { label: "React", icon: SiReact },
  { label: "Next.js", icon: SiNextdotjs },
  { label: "Node.js", icon: SiNodedotjs },
  { label: "Chrome extensions", icon: SiGooglechrome },
  { label: "Tailwind CSS", icon: SiTailwindcss },
  { label: "Git", icon: SiGit },
];

export type SocialItem = {
  label: string;
  href: string;
  icon: Icon;
  external: boolean;
};

export const socialItems: SocialItem[] = [
  {
    label: "Email",
    href: "mailto:zohaibmustafa200@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    label: "GitHub",
    href: "https://github.com/zohaib298",
    icon: SiGithub,
    external: true,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/zohaibmustafa53",
    icon: SiInstagram,
    external: true,
  },
];

export type Project = {
  /** URL-safe identifier — used for the /projects/[slug] route. */
  slug: string;
  title: string;
  /** One-line summary shown on the card. */
  summary: string;
  /** What problem this project solves. */
  problem: string;
  /** What you actually built. */
  built: string;
  /** Your role on the project (e.g. "Solo full-stack developer"). */
  role: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** Path under /public, e.g. "/projects/my-project.jpg". */
  thumbnail: string;
  /** Extra screenshots shown on the project page. */
  gallery?: { src: string; alt: string; width?: number; height?: number }[];
};

export const projects: Project[] = [
  {
    slug: "fire-safety-erp",
    title: "Fire Safety Trading ERP",
    summary:
      "Production ERP running a multi-branch fire safety trading business end to end.",
    problem:
      "Three branches were running sales on spreadsheets and separate files — quotations, invoices, stock and payments each lived somewhere else, so no one could see the real position of a customer or a product without asking around.",
    built:
      "A single Laravel system the sales and operations teams use every day. Sales documents: quotations in three company formats, invoices, cash memos, and incoming and outgoing delivery challans, with PDF output, terms-and-conditions templates and quotations emailed straight to the customer. Inventory and purchasing: products with branch-level and customer-specific pricing, price-change and stock-movement history, and purchase requests that check stock first. Sales tracking: pending-PO follow-up, payment proof uploads, linked documents, and sales by user, product and customer. Field work: daily work reports and survey visits with remarks and attachments. Finance: expenses by category, cash received, bank details, a tax sheet and a project profit report. HR and payroll: employee profiles; daily attendance entered one by one or in bulk from a template; late, absent, half-day, leave, Sunday and overtime rules set per branch; monthly summaries; a payroll sheet with advances, bonuses and deductions; and a printable salary slip for each employee. Sales pipeline: an inquiry that arrives by email is linked in automatically and sorted by city; a quotation is generated from it with the quoted products' datasheets attached, and sent with one click. A WhatsApp follow-up goes to the number in the inquiry automatically, then again after 3 and 7 days if there is no reply, each from the salesperson's own number. The customer's WhatsApp replies appear in the ERP with an estimate of how likely the order is, and every inquiry is tracked through its stages with quotation and conversion rates and a daily report. Admin: role- and branch-scoped access so each branch sees its own data while management sees all three, two-factor login, internal group and private chat, an archive and recycle bin, and Excel exports.",
    role: "Solo developer — requirements, schema, backend and UI",
    stack: ["Laravel", "PHP", "MySQL", "Blade", "DomPDF", "Laravel Excel", "WhatsApp automation"],
    thumbnail: "/projects/erp/erp-dashboard.jpg",
    gallery: [
      { src: "/projects/erp/erp-dashboard.jpg", alt: "ERP dashboard with branch filter and monthly sales, expense and profit cards" },
      { src: "/projects/erp/sales-pipeline.jpg", alt: "Sales Pipeline: inquiries by city and WhatsApp, stage counts, conversion rate and filters", width: 1600, height: 865 },
      { src: "/projects/erp/erp-quote.jpg", alt: "Create Quote screen with product lines and Quick Add from a pasted inquiry" },
      { src: "/projects/erp/erp-quotation-pdf.jpg", alt: "Generated quotation PDF with lots, GST and terms (customer and product details blurred)", width: 1198, height: 1308 },
      { src: "/projects/erp/erp-invoice-pdf.jpg", alt: "Generated invoice with customer, PO and delivery challan references (details blurred)", width: 1168, height: 646 },
      { src: "/projects/erp/erp-sales-report.jpg", alt: "Sales report with invoices, cash memos and payment status by branch" },
      { src: "/projects/erp/erp-inventory.jpg", alt: "Inventory by branch with sorting, date filter and stock balance (products blurred)", width: 1600, height: 992 },
      { src: "/projects/erp/erp-hr.jpg", alt: "HR module: daily attendance with branch-wise late rule" },
    ],
  },
  {
    slug: "auto-quote",
    title: "Auto Quote — AI quotation engine",
    summary:
      "Turns a raw customer inquiry — text, image, PDF, Excel — into a finished quotation.",
    problem:
      "Quotations were typed by hand from whatever the customer sent: a WhatsApp photo of a list, a PDF, an Excel sheet. Each one took real time, and typing product names and prices by hand is where mistakes happen.",
    built:
      "An engine that reads the inquiry in any of those formats, extracts the product lines, and matches them to the catalogue in layers: a cached lookup first, then local fuzzy matching, then an LLM pass for only the lines still unresolved. Built with cost and server load as constraints — the full pipeline result is cached against a hash of the inquiry, each inquiry triggers at most one AI call, prices, units and descriptions are fetched in bulk queries rather than per line, and the routes are throttled.",
    role: "Solo developer — design and implementation",
    stack: ["Laravel", "LLM API", "Document parsing", "Caching"],
    thumbnail: "/projects/auto-quote.svg",
  },
  {
    slug: "school-management",
    title: "School Management System",
    summary:
      "A 24-module school platform, from admissions through to fee collection and reports.",
    problem:
      "Schools run on a dozen disconnected registers — admissions, attendance, exams, fees, transport, library — and the same student data gets written again in each one.",
    built:
      "A React front end on an Express API covering students, teachers, admissions, attendance, exams, fees, finance, HR, payroll, timetable, transport, library, inventory, certificates, ID cards, notices, visitors and reports, plus a parent and student portal. Includes print-ready certificates and ID cards, and an end-to-end Playwright test suite over the main flows.",
    role: "Solo developer — API, front end and tests",
    stack: ["React", "Vite", "Express", "SQL", "Playwright"],
    thumbnail: "/projects/school-management.svg",
  },
  {
    slug: "wa-toolkit",
    title: "WA Toolkit",
    summary:
      "A Chrome extension adding saved quick replies to WhatsApp Web.",
    problem:
      "Sales staff retype the same handful of replies all day, and the existing extensions for this either do far too much or break whenever WhatsApp Web ships a change.",
    built:
      "A Manifest V3 extension built on wa-js: saved quick replies with keyboard shortcuts and assisted sending, stored locally in IndexedDB. Written as a small, readable codebase rather than a patch into someone else's minified bundle, so it stays maintainable.",
    role: "Solo developer",
    stack: ["TypeScript", "React", "Chrome MV3", "Vite", "Dexie"],
    thumbnail: "/projects/wa-toolkit.svg",
  },
  {
    slug: "ai-digital-skills",
    title: "AI Digital Skills Platform",
    summary:
      "A learning platform with a separately deployed API and front end.",
    problem:
      "Course material and learner records needed a proper application rather than a folder of files — with real accounts, uploads and a schema behind them.",
    built:
      "An Express API handling authentication, request validation, file uploads and a defined SQL schema with seed scripts, paired with a React front end, each deployed as its own service.",
    role: "Solo developer — API and front end",
    stack: ["Express 5", "React", "Vite", "SQL", "REST"],
    thumbnail: "/projects/ai-digital-skills.svg",
  },
];
