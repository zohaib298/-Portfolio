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
    slug: "sales-pipeline-demo",
    title: "Sales Pipeline — live demo",
    summary:
      "Inquiry → automatic quote with datasheets → one-click send → WhatsApp follow-ups on day 3 and 7 → order.",
    problem:
      "Quotes went out late and follow-ups depended on someone remembering, so orders slipped away without anyone noticing.",
    built:
      "A clickable version of the sales pipeline in my ERP. Each inquiry gets a quotation generated from its text, the quoted products' datasheets are attached, and it is sent in one click. A simulated clock shows WhatsApp follow-ups going out on their own on day 3 and day 7 until the customer replies; a reply moves the lead to order confirmed, negotiation or lost, and the board, order chance and conversion rate update. Sample leads and a rule-based score; the production version runs on Laravel with real email and WhatsApp.",
    role: "Solo developer",
    stack: ["TypeScript", "React", "Next.js"],
    liveUrl: "/demo/sales-pipeline",
    thumbnail: "/projects/sales-pipeline.svg",
  },
  {
    slug: "hr-payroll-demo",
    title: "HR & Payroll — live demo",
    summary:
      "Mark a month of attendance, change the rules, and watch payroll and the salary slip recalculate.",
    problem:
      "Salaries were worked out by hand from attendance registers, with lates, half days, leave, overtime and advances each handled separately.",
    built:
      "A clickable version of the HR module in my ERP. A month-long attendance grid for five sample employees across branches; click a day to mark it present, late, half day, absent or leave. Rules are editable — how many lates count as a day, paid leaves per month, overtime rate and hours per day. Payroll recalculates live with deductions, overtime, bonus and advance recovery, and a salary slip is shown for any employee.",
    role: "Solo developer",
    stack: ["TypeScript", "React", "Next.js"],
    liveUrl: "/demo/hr-payroll",
    thumbnail: "/projects/hr-payroll.svg",
  },
  {
    slug: "mini-erp-demo",
    title: "Mini ERP — live demo",
    summary:
      "Quotation → invoice → delivery challan → payment, with stock that moves. Click through it, no login.",
    problem:
      "An ERP is hard to show in an interview: the real one holds a company's customers and prices, so it cannot be opened to the public.",
    built:
      "A clickable version of the ERP's main flow with sample data. Create a quotation, convert it to an invoice, issue a delivery challan that reduces stock (and refuses if there is not enough), and mark the payment received. Dashboard figures — invoiced sales, pending payments, open quotations and low-stock items — update live. Runs in the browser and resets on reload.",
    role: "Solo developer",
    stack: ["TypeScript", "React", "Next.js"],
    liveUrl: "/demo/mini-erp",
    thumbnail: "/projects/fire-safety-erp.svg",
  },
  {
    slug: "auto-quote-demo",
    title: "Auto Quote — live demo",
    summary:
      "Paste a customer inquiry and get a priced quotation in milliseconds. Runs in the browser, no login.",
    problem:
      "Customers send product lists in their own words — \"DCP 6kg extinguisher - 20 nos\", \"smoke detectors 40 pcs\". Typing each line into a quotation by hand is slow and error-prone.",
    built:
      "A public version of the quotation engine from my ERP. It splits the inquiry into lines, reads the quantity in any common format, and matches each line to the catalogue in layers: a cached lookup, then local fuzzy matching that respects sizes and units (6 kg is not 6 litres), and an AI step only for the lines still unmatched. Subtotal, GST and grand total are worked out live. Sample catalogue and invented prices.",
    role: "Solo developer",
    stack: ["TypeScript", "React", "Next.js", "Fuzzy matching"],
    liveUrl: "/demo/auto-quote",
    thumbnail: "/projects/auto-quote.svg",
  },
];
