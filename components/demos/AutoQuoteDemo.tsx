"use client";

import { useMemo, useState } from "react";
import { buildQuote, CATALOGUE, SAMPLE_INQUIRIES, type QuoteLine } from "@/lib/autoquote";

const GST = 0.18;
const money = (n: number) =>
  "Rs " + n.toLocaleString("en-PK", { minimumFractionDigits: 0, maximumFractionDigits: 0 });

const METHOD_LABEL: Record<QuoteLine["method"], { text: string; cls: string }> = {
  cache: { text: "Cache", cls: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30" },
  fuzzy: { text: "Fuzzy match", cls: "bg-sky-500/15 text-sky-400 ring-sky-500/30" },
  llm: { text: "Needs AI / review", cls: "bg-amber-500/15 text-amber-400 ring-amber-500/30" },
};

export default function AutoQuoteDemo() {
  const [text, setText] = useState(SAMPLE_INQUIRIES[0].text);
  const [lines, setLines] = useState<QuoteLine[] | null>(null);
  const [ms, setMs] = useState(0);
  const [showCatalogue, setShowCatalogue] = useState(false);

  function run() {
    const t0 = performance.now();
    const result = buildQuote(text);
    setMs(Math.max(1, Math.round(performance.now() - t0)));
    setLines(result);
  }

  const totals = useMemo(() => {
    if (!lines) return null;
    const sub = lines.reduce((s, l) => s + (l.product ? l.product.price * l.qty : 0), 0);
    return { sub, gst: Math.round(sub * GST), total: Math.round(sub * (1 + GST)) };
  }, [lines]);

  const counts = useMemo(() => {
    const c = { cache: 0, fuzzy: 0, llm: 0 };
    lines?.forEach((l) => (c[l.method] += 1));
    return c;
  }, [lines]);

  return (
    <div className="flex flex-col gap-8">
      <div className="rounded-2xl bg-surface/60 p-5 ring-1 ring-line md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="inquiry" className="text-sm font-semibold uppercase tracking-wide text-accent">
            1 · Paste a customer inquiry
          </label>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_INQUIRIES.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => {
                  setText(s.text);
                  setLines(null);
                }}
                className="rounded-full px-3 py-1.5 text-xs text-muted ring-1 ring-line-strong transition-colors hover:text-accent hover:ring-accent"
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <textarea
          id="inquiry"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          spellCheck={false}
          className="mt-4 w-full resize-y rounded-xl bg-base/70 p-4 font-mono text-sm leading-relaxed text-ink ring-1 ring-line-strong outline-none focus:ring-accent"
          placeholder="e.g. DCP 6kg extinguisher - 20 nos"
        />
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={run}
            className="rounded-full bg-accent-strong px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105 active:scale-[0.97]"
          >
            Generate quotation
          </button>
          <button
            type="button"
            onClick={() => setShowCatalogue((v) => !v)}
            className="text-sm text-muted underline-offset-4 hover:text-accent hover:underline"
          >
            {showCatalogue ? "Hide" : "Show"} sample catalogue ({CATALOGUE.length} products)
          </button>
        </div>
        {showCatalogue && (
          <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1 text-xs text-muted sm:grid-cols-2">
            {CATALOGUE.map((p) => (
              <div key={p.sku} className="flex justify-between gap-3 border-b border-line py-1">
                <span>{p.name}</span>
                <span className="shrink-0 font-mono">{money(p.price)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {lines && totals && (
        <div className="rounded-2xl bg-surface/60 p-5 ring-1 ring-line md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">2 · Quotation</h2>
            <p className="font-mono text-xs text-muted">
              {lines.length} lines in {ms} ms · cache {counts.cache} · fuzzy {counts.fuzzy} · AI {counts.llm}
            </p>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-muted">
                <tr className="border-b border-line-strong">
                  <th className="py-2 pr-3">#</th>
                  <th className="py-2 pr-3">Customer wrote</th>
                  <th className="py-2 pr-3">Matched product</th>
                  <th className="py-2 pr-3">How</th>
                  <th className="py-2 pr-3 text-right">Qty</th>
                  <th className="py-2 pr-3 text-right">Rate</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {lines.map((l) => (
                  <tr key={l.lineNo} className="border-b border-line align-top">
                    <td className="py-2.5 pr-3 text-muted">{l.lineNo}</td>
                    <td className="py-2.5 pr-3 font-mono text-xs text-muted">{l.input}</td>
                    <td className="py-2.5 pr-3 text-ink">
                      {l.product ? (
                        <>
                          {l.product.name}
                          <span className="block font-mono text-[11px] text-muted">{l.product.sku}</span>
                        </>
                      ) : (
                        <span className="text-amber-400">Not in catalogue — sent to the AI step</span>
                      )}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] ring-1 ${METHOD_LABEL[l.method].cls}`}>
                        {METHOD_LABEL[l.method].text}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 text-right text-ink">
                      {l.qty} <span className="text-xs text-muted">{l.product?.unit ?? ""}</span>
                    </td>
                    <td className="py-2.5 pr-3 text-right font-mono text-xs text-muted">
                      {l.product ? money(l.product.price) : "—"}
                    </td>
                    <td className="py-2.5 text-right font-mono text-xs text-ink">
                      {l.product ? money(l.product.price * l.qty) : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="text-sm">
                <tr>
                  <td colSpan={6} className="pt-4 pr-3 text-right text-muted">Subtotal</td>
                  <td className="pt-4 text-right font-mono text-ink">{money(totals.sub)}</td>
                </tr>
                <tr>
                  <td colSpan={6} className="pt-1 pr-3 text-right text-muted">GST 18%</td>
                  <td className="pt-1 text-right font-mono text-ink">{money(totals.gst)}</td>
                </tr>
                <tr>
                  <td colSpan={6} className="pt-2 pr-3 text-right font-semibold text-ink">Grand total</td>
                  <td className="pt-2 text-right font-mono font-semibold text-accent">{money(totals.total)}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-muted">
            Press <strong className="text-ink">Generate</strong> again: lines matched by fuzzy search are now cached, so
            they come back instantly as <span className="text-emerald-400">Cache</span>. In the production ERP the
            amber lines go to one LLM call for the whole inquiry; this public demo runs in your browser without an AI
            key, so it only marks them.
          </p>
        </div>
      )}
    </div>
  );
}
