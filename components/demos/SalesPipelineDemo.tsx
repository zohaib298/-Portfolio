"use client";

import { useMemo, useState } from "react";
import { buildQuote, type QuoteLine } from "@/lib/autoquote";

// Sales pipeline demo: inquiry -> auto quote + datasheets -> one-click send ->
// WhatsApp follow-ups on day 3 and day 7 -> customer reply -> order chance.
// Sample leads only; time is simulated with the day buttons.

type Stage = "new" | "quoted" | "waiting" | "won" | "lost";
type Msg = { day: number; from: "us" | "customer" | "system"; text: string };
type Lead = {
  id: number;
  company: string;
  contact: string;
  city: string;
  channel: "Email" | "Website";
  inquiry: string;
  stage: Stage;
  lines: QuoteLine[];
  sentDay: number | null;
  followUps: number;
  replied: "po" | "price" | "later" | null;
  messages: Msg[];
};

const SEED: Omit<Lead, "stage" | "lines" | "sentDay" | "followUps" | "replied" | "messages">[] = [
  { id: 1, company: "Metro Textile Mills", contact: "Mr. Kamran", city: "Lahore", channel: "Email",
    inquiry: "DCP 6kg extinguisher - 20 nos\nSmoke detectors 40 pcs\nManual call point x 8\nFire alarm panel 4 zone - 1" },
  { id: 2, company: "Bilal Construction", contact: "Engr. Bilal", city: "Islamabad", channel: "Website",
    inquiry: "safety helmet yellow 50\nreflective jacket 50\nsafety boots 30 pairs\nfirst aid box 5" },
  { id: 3, company: "Sitara Hospital", contact: "Admin Office", city: "Karachi", channel: "Email",
    inquiry: "CO2 5 kg fire extinguisher qty 6\nEmergency light LED 12 nos\nExit sign boards 10\nfire blanket 4" },
  { id: 4, company: "Al-Noor Plaza", contact: "Mr. Faisal", city: "Rawalpindi", channel: "Website",
    inquiry: "hose reel 30m - 2\nlanding valve 2.5 inch - 2\nsprinkler pendent 120" },
];

const STAGE_LABEL: Record<Stage, string> = {
  new: "Needs a quotation",
  quoted: "Quote ready",
  waiting: "Quoted, waiting",
  won: "Order confirmed",
  lost: "Lost",
};

const money = (n: number) => "Rs " + Math.round(n).toLocaleString("en-PK");
const total = (lines: QuoteLine[]) => lines.reduce((s, l) => s + (l.product ? l.product.price * l.qty : 0), 0) * 1.18;

function chance(l: Lead): number {
  if (l.stage === "won") return 100;
  if (l.stage === "lost") return 0;
  if (l.stage === "new" || l.stage === "quoted") return 20;
  if (l.replied === "price") return 55;
  if (l.replied === "later") return 25;
  return Math.max(10, 40 - l.followUps * 10);
}

export default function SalesPipelineDemo() {
  const [day, setDay] = useState(0);
  const [leads, setLeads] = useState<Lead[]>(() =>
    SEED.map((s) => ({ ...s, stage: "new", lines: [], sentDay: null, followUps: 0, replied: null, messages: [] }))
  );
  const [sel, setSel] = useState(1);
  const lead = leads.find((l) => l.id === sel)!;

  const update = (id: number, fn: (l: Lead) => Lead) => setLeads((ls) => ls.map((l) => (l.id === id ? fn(l) : l)));

  function makeQuote(l: Lead) {
    update(l.id, (x) => ({
      ...x,
      stage: "quoted",
      lines: buildQuote(x.inquiry),
      messages: [...x.messages, { day, from: "system", text: `Inquiry from ${x.channel.toLowerCase()} linked — quotation generated automatically.` }],
    }));
  }

  function send(l: Lead) {
    update(l.id, (x) => ({
      ...x,
      stage: "waiting",
      sentDay: day,
      messages: [
        ...x.messages,
        { day, from: "system", text: `Quotation emailed with ${datasheets(x).length} datasheets attached.` },
        { day, from: "us", text: `Assalam o Alaikum ${x.contact}, we've emailed your quotation (${money(total(x.lines))} incl. GST). Any questions, reply here.` },
      ],
    }));
  }

  function advance(n: number) {
    const target = day + n;
    setLeads((ls) =>
      ls.map((x) => {
        if (x.stage !== "waiting" || x.sentDay === null || x.replied) return x;
        const msgs = [...x.messages];
        let f = x.followUps;
        for (const [k, offset] of [[1, 3], [2, 7]] as const) {
          if (f < k && target >= x.sentDay + offset) {
            f = k;
            msgs.push({
              day: x.sentDay + offset,
              from: "us",
              text: k === 1
                ? `Just following up on the quotation we sent, ${x.contact}. Shall we go ahead?`
                : `Final reminder on your quotation — prices are valid this week. Reply if you'd like to confirm.`,
            });
          }
        }
        return { ...x, followUps: f, messages: msgs };
      })
    );
    setDay(target);
  }

  function reply(l: Lead, kind: "po" | "price" | "later") {
    const text = { po: "Please proceed, PO attached.", price: "Rates are a bit high, can you revise?", later: "Not needed right now, maybe next month." }[kind];
    update(l.id, (x) => ({
      ...x,
      replied: kind,
      stage: kind === "po" ? "won" : kind === "later" ? "lost" : "waiting",
      messages: [...x.messages, { day, from: "customer", text }, { day, from: "system", text: kind === "po" ? "Reply received on WhatsApp — moved to Order confirmed." : "Reply received on WhatsApp — shown in the ERP." }],
    }));
  }

  const counts = useMemo(() => {
    const c: Record<Stage, number> = { new: 0, quoted: 0, waiting: 0, won: 0, lost: 0 };
    leads.forEach((l) => (c[l.stage] += 1));
    return c;
  }, [leads]);
  const sent = leads.filter((l) => l.sentDay !== null).length;
  const conv = sent ? Math.round((counts.won / sent) * 100) : 0;

  const btn = "rounded-full px-4 py-2 text-xs font-semibold ring-1 transition-colors disabled:cursor-not-allowed disabled:opacity-40";
  const card = "rounded-2xl bg-surface/60 p-5 ring-1 ring-line";

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {(["new", "waiting", "won", "lost"] as Stage[]).map((s) => (
          <div key={s} className={card}>
            <p className="text-xs uppercase tracking-wide text-muted">{STAGE_LABEL[s]}</p>
            <p className="mt-2 font-mono text-2xl font-semibold text-ink">{s === "new" ? counts.new + counts.quoted : counts[s]}</p>
          </div>
        ))}
        <div className={card}>
          <p className="text-xs uppercase tracking-wide text-muted">Conversion</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-accent">{conv}%</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-xl bg-base/60 px-4 py-3 ring-1 ring-line">
        <span className="font-mono text-sm text-ink">Day {day}</span>
        <span className="text-xs text-muted">Simulated clock — follow-ups go out by themselves on day 3 and day 7 after a quote is sent.</span>
        <div className="ml-auto flex gap-2">
          <button type="button" onClick={() => advance(1)} className={`${btn} text-ink ring-line-strong hover:text-accent`}>+1 day</button>
          <button type="button" onClick={() => advance(3)} className={`${btn} text-ink ring-line-strong hover:text-accent`}>+3 days</button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]">
        <div className="flex flex-col gap-2">
          {leads.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setSel(l.id)}
              className={`rounded-xl p-4 text-left ring-1 transition-colors ${sel === l.id ? "bg-accent/10 ring-accent" : "bg-surface/60 ring-line hover:ring-line-strong"}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-ink">{l.company}</span>
                <span className="font-mono text-xs text-muted">{chance(l)}%</span>
              </div>
              <p className="mt-1 text-xs text-muted">{l.city} · {l.channel} · {STAGE_LABEL[l.stage]}{l.followUps ? ` · ${l.followUps} follow-up${l.followUps > 1 ? "s" : ""}` : ""}</p>
              <div className="mt-2 h-1 overflow-hidden rounded bg-white/10">
                <div className="h-full bg-accent transition-all" style={{ width: `${chance(l)}%` }} />
              </div>
            </button>
          ))}
        </div>

        <div className={card}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-lg font-semibold text-ink">{lead.company}</p>
              <p className="text-xs text-muted">{lead.contact} · {lead.city} · via {lead.channel}</p>
            </div>
            <span className="rounded-full px-3 py-1 text-xs text-accent ring-1 ring-accent/50">Order chance {chance(lead)}%</span>
          </div>

          <pre className="mt-4 whitespace-pre-wrap rounded-lg bg-base/70 p-3 font-mono text-xs text-muted ring-1 ring-line">{lead.inquiry}</pre>

          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" disabled={lead.stage !== "new"} onClick={() => makeQuote(lead)} className={`${btn} bg-accent-strong text-white ring-accent`}>1 · Auto-generate quote</button>
            <button type="button" disabled={lead.stage !== "quoted"} onClick={() => send(lead)} className={`${btn} bg-accent-strong text-white ring-accent`}>2 · Send with datasheets</button>
          </div>

          {lead.lines.length > 0 && (
            <div className="mt-4">
              <table className="w-full text-left text-xs [&_td]:pr-3">
                <tbody>
                  {lead.lines.map((q) => (
                    <tr key={q.lineNo} className="border-b border-line">
                      <td className="py-1.5 text-ink">{q.product ? q.product.name : <span className="text-amber-400">{q.input} — needs review</span>}</td>
                      <td className="text-right font-mono text-muted">{q.qty}</td>
                      <td className="text-right font-mono text-ink">{q.product ? money(q.product.price * q.qty) : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-right font-mono text-xs text-ink">Total incl. GST {money(total(lead.lines))}</p>
              <p className="mt-2 text-xs text-muted">
                Datasheets attached: {datasheets(lead).map((d) => <span key={d} className="mr-2 inline-block rounded bg-white/5 px-1.5 py-0.5 font-mono text-[11px]">{d}</span>)}
              </p>
            </div>
          )}

          {lead.messages.length > 0 && (
            <div className="mt-5 flex flex-col gap-2 rounded-xl bg-base/70 p-3 ring-1 ring-line">
              <p className="text-[11px] uppercase tracking-wide text-muted">Activity & WhatsApp</p>
              {lead.messages.map((m, i) =>
                m.from === "system" ? (
                  <p key={i} className="text-center text-[11px] text-muted">Day {m.day} · {m.text}</p>
                ) : (
                  <div key={i} className={`max-w-[85%] rounded-xl px-3 py-2 text-xs ${m.from === "us" ? "self-end bg-emerald-600/80 text-white" : "self-start bg-white/10 text-ink"}`}>
                    {m.text}
                    <span className="mt-0.5 block text-right text-[10px] opacity-70">Day {m.day}</span>
                  </div>
                )
              )}
            </div>
          )}

          {lead.stage === "waiting" && !lead.replied && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted">Simulate the customer's WhatsApp reply:</span>
              <button type="button" onClick={() => reply(lead, "po")} className={`${btn} text-emerald-300 ring-emerald-500/40`}>Sends PO</button>
              <button type="button" onClick={() => reply(lead, "price")} className={`${btn} text-amber-300 ring-amber-500/40`}>Asks for discount</button>
              <button type="button" onClick={() => reply(lead, "later")} className={`${btn} text-red-300 ring-red-500/40`}>Not now</button>
            </div>
          )}
        </div>
      </div>
      <p className="text-xs text-muted">Order chance here is a simple rule-based score for the demo (stage, follow-ups without reply, and the kind of reply).</p>
    </div>
  );
}

function datasheets(l: Lead): string[] {
  const skus = new Set(l.lines.filter((q) => q.product).map((q) => q.product!.sku));
  return [...skus].map((s) => `${s}.pdf`);
}
