import type { ComponentType } from "react";
import { Mail } from "lucide-react";
import { SiGithub, SiInstagram } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { EMAIL } from "@/lib/site";

type Icon = ComponentType<{ className?: string }>;

export const skillGroups: { label: string; skills: string[] }[] = [
  { label: "Back end", skills: ["Laravel", "PHP", "MySQL", "SQL", "REST APIs"] },
  { label: "Front end", skills: ["HTML", "CSS", "JavaScript", "Tailwind CSS"] },
  { label: "AI and automation", skills: ["Claude", "Claude Code", "n8n"] },
  { label: "Also used", skills: ["React", "Next.js", "Node.js", "TypeScript", "Chrome extensions", "Git"] },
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
    href: `mailto:${EMAIL}`,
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
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/zohaib-mustafa-328b0a374",
    icon: FaLinkedinIn,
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
  /** What you actually built, in two or three sentences. */
  built: string;
  /** The parts worth talking about in an interview. */
  highlights: { title: string; text: string }[];
  /** Shown above the screenshots. */
  shotsNote: string;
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
      "One Laravel system that the sales and operations teams use every day. It covers a sale from the first inquiry to the invoice, together with stock, purchasing, expenses, attendance and payroll.",
    highlights: [
      { title: "Quick Add", text: "Paste an inquiry as text, an image, a PDF or an Excel sheet and its product lines are matched to the catalogue. It tries a cached lookup first, then fuzzy matching, and uses AI only for lines still unmatched, with at most one AI call per inquiry." },
      { title: "Sales pipeline", text: "Inquiries that arrive by email are linked in automatically. A quotation is generated with the product datasheets attached and sent in one click. WhatsApp follow-ups go out automatically, then again after 3 and 7 days without a reply." },
      { title: "Sales documents", text: "Quotations in three company formats, invoices, cash memos and delivery challans, with PDF output and emailing straight to the customer." },
      { title: "Inventory and purchasing", text: "Branch-level and customer-specific prices, price and stock-movement history, and purchase requests that check stock first." },
      { title: "HR and payroll", text: "Daily attendance one by one or in bulk, late, leave and overtime rules per branch, advances and deductions, and a printable salary slip for each employee." },
      { title: "Finance and reports", text: "Expenses, cash received, a tax sheet, project profit, and sales by user, product and customer." },
      { title: "Access control", text: "Each branch sees its own data while management sees all three. Two-factor login, an archive and recycle bin, and Excel exports." },
    ],
    shotsNote: "Real screens from the system in use. Business figures, customers and products are blurred.",
    role: "Solo developer — requirements, schema, backend and UI",
    stack: ["Laravel", "PHP", "MySQL", "Blade", "DomPDF", "Laravel Excel", "WhatsApp automation", "LLM API"],
    thumbnail: "/projects/erp-cover-wide.svg",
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
    title: "Stock Register",
    summary:
      "Warehouse inventory: stock in and out, bins and racks, low-stock alerts and reports. Opens straight into the dashboard.",
    problem:
      "A warehouse needs to know that what the register says is what is on the rack — every bolt, roll and pipe — and who moved it, when.",
    built:
      "A full-stack inventory system for a warehouse. The public demo runs the same code on an in-memory Postgres filled with sample data, so it opens without a login and resets itself.",
    highlights: [
      { title: "Every item has a place", text: "Items have a SKU, a barcode, and a zone, rack and bin." },
      { title: "Stock you can trust", text: "Goods received, goods issued and adjustments with reasons. Database triggers keep the current stock, not app code." },
      { title: "Alerts and reports", text: "Low-stock and out-of-stock alerts, a 14-day movement chart, top movers, stock value and movement reports." },
      { title: "Who did what", text: "Users with roles and per-page access, and an audit log." },
    ],
    shotsNote: "Screens from the live demo, with sample data.",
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
    title: "Clinic Finder",
    summary:
      "Asks your location and what you need a hospital for, then lists the nearest ones. Covers five Pakistani cities and understands Roman Urdu.",
    problem:
      "When someone needs a heart, eye or children's hospital, they usually ask around or scroll through maps one place at a time. There is no quick way to see what is close, what has an emergency department, and how to get there.",
    built:
      "A Laravel app with 1,336 hospitals and clinics in Islamabad, Rawalpindi, Lahore, Karachi and Peshawar, imported from OpenStreetMap. It asks where you are and what you need a hospital for, then lists the matching places nearest first.",
    highlights: [
      { title: "Understands everyday words", text: "\"dil\", \"aankh ka doctor\", \"bachon ka hospital\" and \"daant\" all lead to the right department." },
      { title: "Nearest first, with a direction", text: "The closest place is shown like a road sign, with its distance and an arrow pointing the way. The rest are numbered to match pins on the map." },
      { title: "Emergencies", text: "Words such as \"chest pain\" or \"accident\" put a Call 1122 button above the results." },
      { title: "Ready to act on", text: "Each place has directions, click-to-call and its five nearest alternatives." },
      { title: "Admin panel and API", text: "Places are added and edited by clicking the map, and a rate-limited public JSON API serves the same search. Covered by feature tests." },
    ],
    shotsNote: "Screens from the live site.",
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
    title: "Blood Donor Finder",
    summary:
      "Paste a WhatsApp blood appeal and the form fills itself. The app asks the best-matched donors nearby and widens the search until every bag is covered.",
    problem:
      "In Pakistan, families often look for blood by forwarding messages on WhatsApp. They don't know which groups are compatible, who lives nearby, or who gave too recently to give again, and donors' phone numbers end up in public groups.",
    built:
      "A Laravel app for five cities. The public demo uses invented donors and simulated answers, says so on every page, and gives the Red Crescent helpline for real needs.",
    highlights: [
      { title: "Reads WhatsApp messages", text: "Paste the appeal families already forward, and the blood group, bags, hospital and time are filled in." },
      { title: "Picks the right donors", text: "Ranked by distance, blood group and how often they answer. Incompatible groups and anyone who gave in the last 12 weeks are left out." },
      { title: "Widens the search by itself", text: "A request starts within 5 km, then goes to 12 and 40 km only if too few people say yes. Answers arrive live on the page and on a map." },
      { title: "Protects donors", text: "Families can write to one donor directly, but call and WhatsApp buttons appear only after that donor agrees. Location is turned into a neighbourhood on the phone, so the exact position is never sent." },
      { title: "Shortage dashboard and API", text: "Which blood groups are running short in each region, how many donors finish their rest each week, and a documented JSON API. 40 automated tests." },
    ],
    shotsNote: "Screens from the live demo. Every donor is made up.",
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
