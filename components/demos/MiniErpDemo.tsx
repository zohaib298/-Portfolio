"use client";

import { useMemo, useState } from "react";
import { CATALOGUE } from "@/lib/autoquote";

// Front-end demo of the ERP's main flow: quotation -> invoice -> delivery challan (stock out) -> payment.
// Sample customers, products and prices only. Everything lives in memory and resets on reload.

type Line = { sku: string; qty: number; rate: number };
type Quote = { no: string; customer: string; date: string; lines: Line[]; status: "Open" | "Invoiced" };
type Invoice = {
  no: string;
  quoteNo: string;
  customer: string;
  date: string;
  lines: Line[];
  delivered: boolean;
  paid: boolean;
};

const GST = 0.18;
const CUSTOMERS = ["Bilal Construction", "Sitara Builders", "Rehman & Sons", "Falcon Interiors", "Metro Textile Mills"];
const PRODUCTS = CATALOGUE.slice(0, 16);
const money = (n: number) => "Rs " + Math.round(n).toLocaleString("en-PK");
const sub = (lines: Line[]) => lines.reduce((s, l) => s + l.qty * l.rate, 0);
const total = (lines: Line[]) => sub(lines) * (1 + GST);
const pname = (sku: string) => CATALOGUE.find((p) => p.sku === sku)?.name ?? sku;
const today = () => new Date().toISOString().slice(0, 10);

const START_STOCK: Record<string, number> = Object.fromEntries(
  PRODUCTS.map((p, i) => [p.sku, [40, 65, 12, 18, 9, 22, 30, 120, 85, 60, 4, 2, 48, 36, 25, 7][i] ?? 20])
);
const MIN_STOCK = 10;

const SEED_QUOTES: Quote[] = [
  { no: "QT-1041", customer: "Bilal Construction", date: "2026-12-18", status: "Invoiced",
    lines: [{ sku: "FE-DCP-06", qty: 12, rate: 5600 }, { sku: "SD-OPT", qty: 20, rate: 1850 }] },
  { no: "QT-1042", customer: "Sitara Builders", date: "2026-12-19", status: "Open",
    lines: [{ sku: "FE-CO2-05", qty: 4, rate: 12500 }, { sku: "FB-1212", qty: 6, rate: 2300 }] },
  { no: "QT-1043", customer: "Metro Textile Mills", date: "2026-12-20", status: "Open",
    lines: [{ sku: "FAP-04Z", qty: 1, rate: 38000 }, { sku: "MCP-RED", qty: 8, rate: 1400 }, { sku: "SNB-24", qty: 6, rate: 2900 }] },
];
const SEED_INVOICES: Invoice[] = [
  { no: "INV-2251", quoteNo: "QT-1041", customer: "Bilal Construction", date: "2026-12-19", delivered: true, paid: false,
    lines: SEED_QUOTES[0].lines },
];

type Tab = "quotes" | "invoices" | "stock" | "new";

export default function MiniErpDemo() {
  const [tab, setTab] = useState<Tab>("quotes");
  const [quotes, setQuotes] = useState<Quote[]>(SEED_QUOTES);
  const [invoices, setInvoices] = useState<Invoice[]>(SEED_INVOICES);
  const [stock, setStock] = useState<Record<string, number>>(() => {
    const s = { ...START_STOCK };
    SEED_INVOICES.filter((i) => i.delivered).forEach((i) => i.lines.forEach((l) => (s[l.sku] -= l.qty)));
    return s;
  });
  const [log, setLog] = useState<string[]>(["Demo ready — sample data loaded."]);
  const note = (m: string) => setLog((l) => [m, ...l].slice(0, 6));

  // New quotation form
  const [cust, setCust] = useState(CUSTOMERS[0]);
  const [draft, setDraft] = useState<Line[]>([{ sku: PRODUCTS[0].sku, qty: 1, rate: PRODUCTS[0].price }]);

  const kpi = useMemo(() => {
    const sales = invoices.reduce((s, i) => s + total(i.lines), 0);
    const pending = invoices.filter((i) => !i.paid).reduce((s, i) => s + total(i.lines), 0);
    const low = PRODUCTS.filter((p) => (stock[p.sku] ?? 0) < MIN_STOCK).length;
    const open = quotes.filter((q) => q.status === "Open").length;
    return { sales, pending, low, open };
  }, [invoices, quotes, stock]);

  function convert(q: Quote) {
    const no = "INV-" + (2251 + invoices.length);
    setInvoices((v) => [{ no, quoteNo: q.no, customer: q.customer, date: today(), lines: q.lines, delivered: false, paid: false }, ...v]);
    setQuotes((v) => v.map((x) => (x.no === q.no ? { ...x, status: "Invoiced" } : x)));
    note(`${q.no} converted to ${no}.`);
    setTab("invoices");
  }

  function deliver(inv: Invoice) {
    const short = inv.lines.find((l) => (stock[l.sku] ?? 0) < l.qty);
    if (short) {
      note(`Cannot deliver ${inv.no}: only ${stock[short.sku] ?? 0} of ${pname(short.sku)} in stock.`);
      return;
    }
    setStock((s) => {
      const n = { ...s };
      inv.lines.forEach((l) => (n[l.sku] -= l.qty));
      return n;
    });
    setInvoices((v) => v.map((x) => (x.no === inv.no ? { ...x, delivered: true } : x)));
    note(`Delivery challan DC-${inv.no.slice(4)} issued — stock reduced.`);
  }

  function pay(inv: Invoice) {
    setInvoices((v) => v.map((x) => (x.no === inv.no ? { ...x, paid: true } : x)));
    note(`Payment of ${money(total(inv.lines))} received for ${inv.no}.`);
  }

  function saveQuote() {
    const lines = draft.filter((l) => l.qty > 0);
    if (!lines.length) return;
    const no = "QT-" + (1041 + quotes.length);
    setQuotes((v) => [{ no, customer: cust, date: today(), lines, status: "Open" }, ...v]);
    setDraft([{ sku: PRODUCTS[0].sku, qty: 1, rate: PRODUCTS[0].price }]);
    note(`${no} created for ${cust}.`);
    setTab("quotes");
  }

  function reset() {
    setQuotes(SEED_QUOTES);
    setInvoices(SEED_INVOICES);
    const s = { ...START_STOCK };
    SEED_INVOICES.forEach((i) => i.lines.forEach((l) => (s[l.sku] -= l.qty)));
    setStock(s);
    setLog(["Demo reset."]);
    setTab("quotes");
  }

  const btn =
    "rounded-full px-3 py-1.5 text-xs font-medium ring-1 transition-colors disabled:cursor-not-allowed disabled:opacity-40";
  const card = "rounded-2xl bg-surface/60 p-5 ring-1 ring-line";

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["Invoiced sales", money(kpi.sales)],
          ["Payment pending", money(kpi.pending)],
          ["Open quotations", String(kpi.open)],
          ["Low-stock items", String(kpi.low)],
        ].map(([k, v]) => (
          <div key={k} className={card}>
            <p className="text-xs uppercase tracking-wide text-muted">{k}</p>
            <p className="mt-2 font-mono text-lg font-semibold text-ink">{v}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ["quotes", "Quotations"],
            ["invoices", "Invoices"],
            ["stock", "Inventory"],
            ["new", "+ New quotation"],
          ] as [Tab, string][]
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`rounded-full px-4 py-2 text-sm ring-1 transition-colors ${
              tab === k ? "bg-accent-strong text-white ring-accent" : "text-muted ring-line-strong hover:text-accent"
            }`}
          >
            {label}
          </button>
        ))}
        <button type="button" onClick={reset} className="ml-auto text-xs text-muted hover:text-accent">
          Reset demo
        </button>
      </div>

      <div className={card}>
        {tab === "quotes" && (
          <table className="w-full text-left text-sm [&_td]:pr-4 [&_th]:pr-4">
            <thead className="text-xs uppercase tracking-wide text-muted">
              <tr className="border-b border-line-strong">
                <th className="py-2">Quote</th><th>Customer</th><th>Items</th><th className="text-right">Total incl. GST</th><th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((q) => (
                <tr key={q.no} className="border-b border-line">
                  <td className="py-2.5 font-mono text-xs text-ink">{q.no}<span className="block text-muted">{q.date}</span></td>
                  <td className="text-ink">{q.customer}</td>
                  <td className="text-xs text-muted">{q.lines.map((l) => `${l.qty} × ${pname(l.sku)}`).join(", ")}</td>
                  <td className="text-right font-mono text-xs text-ink">{money(total(q.lines))}</td>
                  <td className="text-right">
                    {q.status === "Open" ? (
                      <button type="button" onClick={() => convert(q)} className={`${btn} text-accent ring-accent/50 hover:bg-accent/10`}>
                        Convert to invoice
                      </button>
                    ) : (
                      <span className="text-xs text-muted">Invoiced</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {tab === "invoices" && (
          <table className="w-full text-left text-sm [&_td]:pr-4 [&_th]:pr-4">
            <thead className="text-xs uppercase tracking-wide text-muted">
              <tr className="border-b border-line-strong">
                <th className="py-2">Invoice</th><th>Customer</th><th className="text-right">Total</th><th>Status</th><th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((i) => (
                <tr key={i.no} className="border-b border-line">
                  <td className="py-2.5 font-mono text-xs text-ink">{i.no}<span className="block text-muted">from {i.quoteNo}</span></td>
                  <td className="text-ink">{i.customer}</td>
                  <td className="text-right font-mono text-xs text-ink">{money(total(i.lines))}</td>
                  <td className="text-xs">
                    <span className={i.delivered ? "text-emerald-400" : "text-amber-400"}>{i.delivered ? "Delivered" : "Not delivered"}</span>
                    <span className="text-muted"> · </span>
                    <span className={i.paid ? "text-emerald-400" : "text-amber-400"}>{i.paid ? "Paid" : "Payment pending"}</span>
                  </td>
                  <td className="space-x-2 text-right">
                    <button type="button" disabled={i.delivered} onClick={() => deliver(i)} className={`${btn} text-ink ring-line-strong hover:text-accent`}>
                      Issue challan
                    </button>
                    <button type="button" disabled={i.paid} onClick={() => pay(i)} className={`${btn} text-ink ring-line-strong hover:text-accent`}>
                      Mark paid
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {tab === "stock" && (
          <table className="w-full text-left text-sm [&_td]:pr-4 [&_th]:pr-4">
            <thead className="text-xs uppercase tracking-wide text-muted">
              <tr className="border-b border-line-strong">
                <th className="py-2">SKU</th><th>Product</th><th className="text-right">In stock</th><th className="text-right">Rate</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.map((p) => {
                const q = stock[p.sku] ?? 0;
                return (
                  <tr key={p.sku} className="border-b border-line">
                    <td className="py-2 font-mono text-xs text-muted">{p.sku}</td>
                    <td className="text-ink">{p.name}</td>
                    <td className={`text-right font-mono text-xs ${q < MIN_STOCK ? "text-amber-400" : "text-ink"}`}>
                      {q} {p.unit}{q < MIN_STOCK ? " · low" : ""}
                    </td>
                    <td className="text-right font-mono text-xs text-muted">{money(p.price)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        {tab === "new" && (
          <div className="flex flex-col gap-4">
            <label className="text-xs uppercase tracking-wide text-muted">
              Customer
              <select value={cust} onChange={(e) => setCust(e.target.value)} className="mt-1 block w-full rounded-lg bg-base/70 p-2 text-sm text-ink ring-1 ring-line-strong md:w-80">
                {CUSTOMERS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            {draft.map((l, idx) => (
              <div key={idx} className="flex flex-wrap items-end gap-3">
                <select
                  value={l.sku}
                  onChange={(e) => {
                    const p = PRODUCTS.find((x) => x.sku === e.target.value)!;
                    setDraft((d) => d.map((x, j) => (j === idx ? { ...x, sku: p.sku, rate: p.price } : x)));
                  }}
                  className="min-w-56 flex-1 rounded-lg bg-base/70 p-2 text-sm text-ink ring-1 ring-line-strong"
                >
                  {PRODUCTS.map((p) => <option key={p.sku} value={p.sku}>{p.name}</option>)}
                </select>
                <input
                  type="number" min={1} value={l.qty}
                  onChange={(e) => setDraft((d) => d.map((x, j) => (j === idx ? { ...x, qty: Math.max(0, Number(e.target.value)) } : x)))}
                  className="w-24 rounded-lg bg-base/70 p-2 text-sm text-ink ring-1 ring-line-strong" aria-label="Quantity"
                />
                <span className="w-32 text-right font-mono text-xs text-muted">{money(l.qty * l.rate)}</span>
                <button type="button" onClick={() => setDraft((d) => d.filter((_, j) => j !== idx))} className="text-xs text-muted hover:text-accent">Remove</button>
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => setDraft((d) => [...d, { sku: PRODUCTS[1].sku, qty: 1, rate: PRODUCTS[1].price }])} className={`${btn} text-ink ring-line-strong hover:text-accent`}>
                + Add line
              </button>
              <span className="ml-auto font-mono text-sm text-ink">Total incl. GST: {money(total(draft))}</span>
              <button type="button" onClick={saveQuote} className="rounded-full bg-accent-strong px-5 py-2 text-sm font-semibold text-white hover:scale-105">
                Save quotation
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl bg-base/60 p-4 font-mono text-xs text-muted ring-1 ring-line">
        {log.map((m, i) => (
          <p key={i} className={i === 0 ? "text-ink" : ""}>› {m}</p>
        ))}
      </div>
    </div>
  );
}
