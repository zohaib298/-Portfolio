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
      "A single Laravel system the sales and operations teams use every day. Sales documents: quotations in three company formats, invoices, cash memos, and incoming and outgoing delivery challans, with PDF output, terms-and-conditions templates and quotations emailed straight to the customer. Quick Add: paste a customer inquiry as text, an image, a PDF or an Excel sheet and its product lines are matched to the catalogue — a cached lookup first, then fuzzy matching, then an LLM only for the lines still unmatched, with at most one AI call per inquiry. Inventory and purchasing: products with branch-level and customer-specific pricing, price-change and stock-movement history, and purchase requests that check stock first. Sales tracking: pending-PO follow-up, payment proof uploads, linked documents, and sales by user, product and customer. Field work: daily work reports and survey visits with remarks and attachments. Finance: expenses by category, cash received, bank details, a tax sheet and a project profit report. HR and payroll: employee profiles; daily attendance entered one by one or in bulk from a template; late, absent, half-day, leave, Sunday and overtime rules set per branch; monthly summaries; a payroll sheet with advances, bonuses and deductions; and a printable salary slip for each employee. Sales pipeline: an inquiry that arrives by email is linked in automatically and sorted by city; a quotation is generated from it with the quoted products' datasheets attached, and sent with one click. A WhatsApp follow-up goes to the number in the inquiry automatically, then again after 3 and 7 days if there is no reply, each from the salesperson's own number. The customer's WhatsApp replies appear in the ERP with an estimate of how likely the order is, and every inquiry is tracked through its stages with quotation and conversion rates and a daily report. Admin: role- and branch-scoped access so each branch sees its own data while management sees all three, two-factor login, internal group and private chat, an archive and recycle bin, and Excel exports.",
    role: "Solo developer — requirements, schema, backend and UI",
    stack: ["Laravel", "PHP", "MySQL", "Blade", "DomPDF", "Laravel Excel", "WhatsApp automation", "LLM API"],
    thumbnail: "/projects/erp-cover.svg",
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
    slug: "stock-register",
    title: "Stock Register — live demo",
    summary:
      "Warehouse inventory: stock in and out, bins and racks, low-stock alerts and reports. Opens straight into the dashboard.",
    problem:
      "A warehouse needs to know that what the register says is what is on the rack — every bolt, roll and pipe — and who moved it, when.",
    built:
      "A full-stack inventory system. Items with SKU and barcode, zones, racks and bins; goods received and goods issued against suppliers and customers; stock adjustments with reasons; current stock kept by database triggers rather than app code; low-stock and out-of-stock alerts; a 14-day movement chart, top movers, stock value and movement reports; users with roles and per-page access, and an audit log. The public demo runs the same code on an in-memory Postgres seeded with sample data, so it opens without a login and resets itself.",
    role: "Solo developer — database, API and front end",
    stack: ["Node.js", "Express", "PostgreSQL", "React", "Tailwind CSS"],
    liveUrl: "https://stock-register-demo.vercel.app",
    thumbnail: "/projects/stock-register-dashboard.jpg",
    gallery: [
      { src: "/projects/stock-register-dashboard.jpg", alt: "Dashboard: stock value, low stock, 14-day movements and alerts", width: 1600, height: 1000 },
      { src: "/projects/stock-register-items.jpg", alt: "Items with SKU, bin location and live stock", width: 1600, height: 1000 },
    ],
  },
  {
    slug: "clinic-finder",
    title: "Clinic Finder Pakistan — live",
    summary:
      "Asks your location and what you need a hospital for, then lists the nearest ones — five Pakistani cities, Roman Urdu search.",
    problem:
      "When someone needs a heart, eye or children's hospital, they usually ask around or scroll through maps one place at a time. There is no quick way to see what is close, what has an emergency department, and how to get there.",
    built:
      "A Laravel app with 1,336 hospitals and clinics in Islamabad, Rawalpindi, Lahore, Karachi and Peshawar, imported from OpenStreetMap. On opening, the site asks for the visitor's location, then \"What do you need a hospital for?\" (aap ko kis marz ke liye hospital chahiye?) — type it or pick a department, and matching hospitals are listed nearest first; if location is blocked it asks for the city, and if the illness isn't recognised it shows the nearest general hospitals. Search understands everyday words as well as names — \"dil\", \"aankh ka doctor\", \"bachon ka hospital\", \"daant\" — and maps them to departments. \"Nearest to me\" uses the browser's location to sort by distance in kilometres. The nearest place is set like a road sign, with its distance and an arrow in its real direction; the rest are numbered to match pins on a Leaflet map. Urgent words such as \"chest pain\" or \"accident\" put a Call 1122 button above the results. Filters for city, department, hospital or clinic, and places marked with an emergency department. Each place has directions, click-to-call and its five nearest alternatives. An admin panel (Laravel auth) adds, edits and removes places, with the location set by clicking the map, and a rate-limited public JSON API serves the same search. Covered by feature tests; an emergency banner with 1122 and 115 is on every page.",
    role: "Solo developer — data import, backend, UI and deployment",
    stack: ["Laravel", "PHP", "SQLite", "Blade", "Tailwind CSS", "Leaflet", "OpenStreetMap", "PHPUnit"],
    liveUrl: "https://clinic-finder-pk.vercel.app",
    repoUrl: "https://github.com/zohaib298/clinic-finder",
    thumbnail: "/projects/clinic-finder-v2-home.jpg",
    gallery: [
      { src: "/projects/clinic-finder-v2-welcome.jpg", alt: "Welcome question after location is allowed: what do you need a hospital for?", width: 1600, height: 1000 },
      { src: "/projects/clinic-finder-v2-home.jpg", alt: "Heart hospitals in Lahore listed nearest first, with distance in km", width: 1600, height: 1000 },
      { src: "/projects/clinic-finder-v2-detail.jpg", alt: "Hospital page with directions, map and the five nearest alternatives", width: 1600, height: 1000 },
    ],
  },
  {
    slug: "blood-donor-finder",
    title: "Blood Donor Finder — live demo",
    summary:
      "Paste a WhatsApp blood appeal and the form fills itself. The app asks the best-matched donors nearby and widens the search until every bag is covered.",
    problem:
      "In Pakistan, families often look for blood by forwarding messages on WhatsApp. They don't know which groups are compatible, who lives nearby, or who gave too recently to give again, and donors' phone numbers end up in public groups.",
    built:
      "A Laravel app for five cities. It reads the WhatsApp messages families already forward and fills in the blood group, bags, hospital and time. Donors are ranked by distance, blood group and how often they answer, leaving out incompatible groups and anyone who gave in the last 12 weeks. A request starts within 5 km and widens to 12 and then 40 km only if too few people say yes, with answers arriving live on the page and on a map. A dashboard shows which blood groups are running short in each region and how many donors finish their rest each week. Donors get a card with nearby requests, a rest timer and a calendar reminder, and there is a JSON API with documentation. Families can also write to one donor directly; WhatsApp and call buttons appear only after that donor agrees, so lists never show a phone number. \"Use my location\" works out the neighbourhood on the phone, so the exact position is never sent. The public demo uses invented donors and simulated answers, says so on every page, and gives the Red Crescent helpline for real needs. 40 automated tests.",
    role: "Solo developer — design, backend, UI, tests and deployment",
    stack: ["Laravel", "PHP", "SQLite", "Blade", "Tailwind CSS", "JavaScript", "MapLibre", "REST API", "PHPUnit"],
    liveUrl: "https://blood-donor-finder-pk.vercel.app",
    repoUrl: "https://github.com/zohaib298/blood-donor-finder",
    thumbnail: "/projects/blood-donor-v2-home.jpg",
    gallery: [
      { src: "/projects/blood-donor-v2-home.jpg", alt: "Home page: eight blood groups shown as blood bag labels", width: 1600, height: 1000 },
      { src: "/projects/blood-donor-v2-request.jpg", alt: "A request with one of two bags covered, donors' answers and a live map", width: 1600, height: 1000 },
      { src: "/projects/blood-donor-v2-message.jpg", alt: "Pasting a WhatsApp message to fill in the request form", width: 1600, height: 1000 },
      { src: "/projects/blood-donor-v3-donors.jpg", alt: "B positive donors near Gulberg, Lahore, on a map and by distance", width: 1600, height: 1000 },
      { src: "/projects/blood-donor-v3-contact.jpg", alt: "A conversation with a donor who agreed, with WhatsApp and call buttons", width: 1600, height: 1000 },
      { src: "/projects/blood-donor-v2-dashboard.jpg", alt: "Dashboard of blood shortages by region and blood group", width: 1600, height: 1000 },
    ],
  },
];
