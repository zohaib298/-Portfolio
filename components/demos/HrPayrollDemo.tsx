"use client";

import { useMemo, useState } from "react";

// HR & payroll demo: a month of attendance -> payroll -> salary slip.
// Sample employees, salaries and rules; everything stays in the browser.

type Status = "P" | "L" | "H" | "A" | "LV" | "OFF";
type Emp = { id: number; name: string; role: string; branch: string; salary: number; advance: number; bonus: number };

const YEAR = 2026;
const MONTH = 11; // December (0-based)
const DAYS = new Date(YEAR, MONTH + 1, 0).getDate();
const isSunday = (d: number) => new Date(YEAR, MONTH, d).getDay() === 0;

const EMPLOYEES: Emp[] = [
  { id: 1, name: "Ali Raza", role: "Sales Officer", branch: "Islamabad", salary: 65000, advance: 5000, bonus: 0 },
  { id: 2, name: "Hina Shah", role: "Accounts", branch: "Islamabad", salary: 58000, advance: 0, bonus: 2000 },
  { id: 3, name: "Usman Tariq", role: "Store Keeper", branch: "Lahore", salary: 42000, advance: 3000, bonus: 0 },
  { id: 4, name: "Sana Iqbal", role: "Admin", branch: "Lahore", salary: 48000, advance: 0, bonus: 0 },
  { id: 5, name: "Bilal Ahmed", role: "Technician", branch: "Karachi", salary: 50000, advance: 0, bonus: 1500 },
];

const NEXT: Record<Status, Status> = { P: "L", L: "H", H: "A", A: "LV", LV: "P", OFF: "OFF" };
const STYLE: Record<Status, string> = {
  P: "bg-emerald-500/20 text-emerald-300",
  L: "bg-amber-500/25 text-amber-300",
  H: "bg-sky-500/25 text-sky-300",
  A: "bg-red-500/25 text-red-300",
  LV: "bg-violet-500/25 text-violet-300",
  OFF: "bg-white/5 text-muted",
};
const LEGEND: [Status, string][] = [["P", "Present"], ["L", "Late"], ["H", "Half day"], ["A", "Absent"], ["LV", "Leave"], ["OFF", "Sunday"]];

function seedRng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function seedAttendance(): Record<number, Status[]> {
  const rnd = seedRng(20261221);
  const out: Record<number, Status[]> = {};
  for (const e of EMPLOYEES) {
    out[e.id] = Array.from({ length: DAYS }, (_, i) => {
      const d = i + 1;
      if (isSunday(d)) return "OFF";
      const r = rnd();
      return r < 0.78 ? "P" : r < 0.88 ? "L" : r < 0.92 ? "H" : r < 0.96 ? "A" : "LV";
    });
  }
  return out;
}

function seedOvertime(): Record<number, number> {
  const rnd = seedRng(7);
  return Object.fromEntries(EMPLOYEES.map((e) => [e.id, Math.floor(rnd() * 14)]));
}

const money = (n: number) => "Rs " + Math.round(n).toLocaleString("en-PK");

export default function HrPayrollDemo() {
  const [att, setAtt] = useState<Record<number, Status[]>>(seedAttendance);
  const [ot, setOt] = useState<Record<number, number>>(seedOvertime);
  const [rules, setRules] = useState({ latesPerDay: 3, paidLeaves: 2, otRate: 1.5, hoursPerDay: 10 });
  const [slipFor, setSlipFor] = useState(EMPLOYEES[0].id);

  const payroll = useMemo(
    () =>
      EMPLOYEES.map((e) => {
        const days = att[e.id];
        const c = { P: 0, L: 0, H: 0, A: 0, LV: 0, OFF: 0 } as Record<Status, number>;
        days.forEach((s) => (c[s] += 1));
        const dayRate = e.salary / DAYS;
        const lateDays = Math.floor(c.L / Math.max(1, rules.latesPerDay));
        const unpaidLeave = Math.max(0, c.LV - rules.paidLeaves);
        const deductDays = c.A + c.H * 0.5 + lateDays + unpaidLeave;
        const deduction = deductDays * dayRate;
        const otPay = (ot[e.id] || 0) * (dayRate / rules.hoursPerDay) * rules.otRate;
        const net = e.salary - deduction + otPay + e.bonus - e.advance;
        return { e, c, dayRate, lateDays, unpaidLeave, deductDays, deduction, otPay, net };
      }),
    [att, ot, rules]
  );

  const totals = payroll.reduce((s, r) => s + r.net, 0);
  const slip = payroll.find((r) => r.e.id === slipFor)!;

  function cycle(id: number, i: number) {
    setAtt((a) => ({ ...a, [id]: a[id].map((s, j) => (j === i ? NEXT[s] : s)) }));
  }

  const card = "rounded-2xl bg-surface/60 p-5 ring-1 ring-line";
  const num = "w-16 rounded-md bg-base/70 px-2 py-1 text-right text-sm text-ink ring-1 ring-line-strong";

  return (
    <div className="flex flex-col gap-6">
      <div className={card}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">1 · Attendance — December 2026</h2>
          <div className="flex flex-wrap gap-2 text-[11px]">
            {LEGEND.map(([s, label]) => (
              <span key={s} className={`rounded px-1.5 py-0.5 ${STYLE[s]}`}>{s} {label}</span>
            ))}
          </div>
        </div>
        <p className="mt-2 text-xs text-muted">Click any day to change it — payroll below updates instantly.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="border-separate border-spacing-[3px] text-[11px]">
            <thead>
              <tr>
                <th className="sticky left-0 bg-surface pr-3 text-left font-medium text-muted">Employee</th>
                {Array.from({ length: DAYS }, (_, i) => (
                  <th key={i} className={`w-7 font-mono font-normal ${isSunday(i + 1) ? "text-accent" : "text-muted"}`}>{i + 1}</th>
                ))}
                <th className="pl-2 font-medium text-muted">OT h</th>
              </tr>
            </thead>
            <tbody>
              {EMPLOYEES.map((e) => (
                <tr key={e.id}>
                  <td className="sticky left-0 whitespace-nowrap bg-surface pr-3 text-xs text-ink">
                    {e.name}<span className="block text-[10px] text-muted">{e.branch}</span>
                  </td>
                  {att[e.id].map((s, i) => (
                    <td key={i}>
                      <button
                        type="button"
                        disabled={s === "OFF"}
                        onClick={() => cycle(e.id, i)}
                        className={`h-7 w-7 rounded font-mono ${STYLE[s]} ${s === "OFF" ? "cursor-default" : "hover:ring-1 hover:ring-accent"}`}
                        aria-label={`${e.name} day ${i + 1}: ${s}`}
                      >
                        {s === "OFF" ? "·" : s}
                      </button>
                    </td>
                  ))}
                  <td className="pl-2">
                    <input
                      type="number" min={0} value={ot[e.id]}
                      onChange={(ev) => setOt((o) => ({ ...o, [e.id]: Math.max(0, Number(ev.target.value)) }))}
                      className="w-14 rounded bg-base/70 px-1.5 py-1 text-right text-xs text-ink ring-1 ring-line-strong"
                      aria-label={`${e.name} overtime hours`}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={card}>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">2 · Rules</h2>
        <div className="mt-3 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
          <label className="flex items-center gap-2">Lates that count as 1 day <input type="number" min={1} className={num} value={rules.latesPerDay} onChange={(e) => setRules((r) => ({ ...r, latesPerDay: Math.max(1, Number(e.target.value)) }))} /></label>
          <label className="flex items-center gap-2">Paid leaves / month <input type="number" min={0} className={num} value={rules.paidLeaves} onChange={(e) => setRules((r) => ({ ...r, paidLeaves: Math.max(0, Number(e.target.value)) }))} /></label>
          <label className="flex items-center gap-2">Overtime rate × <input type="number" min={1} step={0.25} className={num} value={rules.otRate} onChange={(e) => setRules((r) => ({ ...r, otRate: Math.max(1, Number(e.target.value)) }))} /></label>
          <label className="flex items-center gap-2">Hours per day <input type="number" min={1} className={num} value={rules.hoursPerDay} onChange={(e) => setRules((r) => ({ ...r, hoursPerDay: Math.max(1, Number(e.target.value)) }))} /></label>
        </div>
        <p className="mt-3 text-xs text-muted">Absent = 1 day cut · Half day = ½ day · Leave beyond the paid allowance is unpaid · Day rate = salary ÷ days in month.</p>
      </div>

      <div className={card}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">3 · Payroll</h2>
          <p className="font-mono text-xs text-muted">Total payable: <span className="text-ink">{money(totals)}</span></p>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm [&_td]:pr-3 [&_th]:pr-3">
            <thead className="text-xs uppercase tracking-wide text-muted">
              <tr className="border-b border-line-strong">
                <th className="py-2">Employee</th><th className="text-right">Salary</th><th className="text-center">P / L / H / A / LV</th>
                <th className="text-right">Cut days</th><th className="text-right">Deduction</th><th className="text-right">OT pay</th>
                <th className="text-right">Bonus</th><th className="text-right">Advance</th><th className="text-right">Net pay</th><th />
              </tr>
            </thead>
            <tbody>
              {payroll.map((r) => (
                <tr key={r.e.id} className={`border-b border-line ${slipFor === r.e.id ? "bg-accent/5" : ""}`}>
                  <td className="py-2.5 text-ink">{r.e.name}<span className="block text-xs text-muted">{r.e.role}</span></td>
                  <td className="text-right font-mono text-xs">{money(r.e.salary)}</td>
                  <td className="text-center font-mono text-xs text-muted">{r.c.P} / {r.c.L} / {r.c.H} / {r.c.A} / {r.c.LV}</td>
                  <td className="text-right font-mono text-xs">{r.deductDays}</td>
                  <td className="text-right font-mono text-xs text-red-300">{r.deduction > 0 ? "−" + money(r.deduction) : "—"}</td>
                  <td className="text-right font-mono text-xs text-emerald-300">{r.otPay > 0 ? "+" + money(r.otPay) : "—"}</td>
                  <td className="text-right font-mono text-xs">{r.e.bonus ? "+" + money(r.e.bonus) : "—"}</td>
                  <td className="text-right font-mono text-xs">{r.e.advance ? "−" + money(r.e.advance) : "—"}</td>
                  <td className="text-right font-mono text-xs font-semibold text-ink">{money(r.net)}</td>
                  <td className="text-right">
                    <button type="button" onClick={() => setSlipFor(r.e.id)} className="whitespace-nowrap text-xs text-accent hover:underline">Slip</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={card}>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">4 · Salary slip</h2>
        <div className="mt-4 max-w-xl rounded-xl bg-white p-6 text-[13px] text-neutral-800">
          <div className="flex items-start justify-between border-b border-neutral-200 pb-3">
            <div>
              <p className="text-base font-bold text-neutral-900">Salary Slip — December 2026</p>
              <p className="text-xs text-neutral-500">Sample Company (Pvt.) Ltd.</p>
            </div>
            <p className="text-right text-xs text-neutral-500">{slip.e.branch}<br />Emp #{String(slip.e.id).padStart(3, "0")}</p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-y-1">
            <span className="text-neutral-500">Name</span><span className="text-right font-medium">{slip.e.name}</span>
            <span className="text-neutral-500">Designation</span><span className="text-right">{slip.e.role}</span>
            <span className="text-neutral-500">Days present / late / half / absent / leave</span>
            <span className="text-right font-mono">{slip.c.P} / {slip.c.L} / {slip.c.H} / {slip.c.A} / {slip.c.LV}</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-y-1 border-t border-neutral-200 pt-3 font-mono text-xs">
            <span className="font-sans text-neutral-500">Basic salary</span><span className="text-right">{money(slip.e.salary)}</span>
            <span className="font-sans text-neutral-500">Overtime ({ot[slip.e.id]} h)</span><span className="text-right">+{money(slip.otPay)}</span>
            {slip.e.bonus > 0 && (<><span className="font-sans text-neutral-500">Bonus</span><span className="text-right">+{money(slip.e.bonus)}</span></>)}
            <span className="font-sans text-neutral-500">Attendance deduction ({slip.deductDays} days)</span><span className="text-right">−{money(slip.deduction)}</span>
            {slip.e.advance > 0 && (<><span className="font-sans text-neutral-500">Advance recovered</span><span className="text-right">−{money(slip.e.advance)}</span></>)}
          </div>
          <div className="mt-3 flex justify-between border-t-2 border-neutral-900 pt-2 text-base font-bold text-neutral-900">
            <span>Net pay</span><span className="font-mono">{money(slip.net)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
