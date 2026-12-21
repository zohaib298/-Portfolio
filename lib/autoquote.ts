// Auto Quote demo engine — the same layered idea as the production ERP:
// 1) cache / known phrases, 2) local fuzzy matching, 3) anything left would go to an LLM.
// The catalogue and prices below are invented sample data.

export type Product = {
  sku: string;
  name: string;
  unit: string;
  price: number;
  aliases?: string[];
};

export const CATALOGUE: Product[] = [
  { sku: "FE-DCP-04", name: "Fire Extinguisher DCP 4 kg", unit: "Nos", price: 4200, aliases: ["dcp 4kg", "dry powder 4 kg"] },
  { sku: "FE-DCP-06", name: "Fire Extinguisher DCP 6 kg", unit: "Nos", price: 5600, aliases: ["dcp 6kg", "dry powder 6 kg", "abc 6 kg"] },
  { sku: "FE-DCP-12", name: "Fire Extinguisher DCP 12 kg", unit: "Nos", price: 9800, aliases: ["dcp 12kg"] },
  { sku: "FE-CO2-02", name: "Fire Extinguisher CO2 2 kg", unit: "Nos", price: 6900, aliases: ["co2 2kg", "carbon dioxide 2 kg"] },
  { sku: "FE-CO2-05", name: "Fire Extinguisher CO2 5 kg", unit: "Nos", price: 12500, aliases: ["co2 5kg", "carbon dioxide 5 kg"] },
  { sku: "FE-FOAM-09", name: "Fire Extinguisher Foam 9 L", unit: "Nos", price: 8700, aliases: ["afff 9 ltr", "foam 9 litre"] },
  { sku: "FB-1212", name: "Fire Blanket 1.2 x 1.2 m", unit: "Nos", price: 2300, aliases: ["fire blanket"] },
  { sku: "SD-OPT", name: "Smoke Detector Optical", unit: "Nos", price: 1850, aliases: ["smoke sensor", "optical detector"] },
  { sku: "HD-ROR", name: "Heat Detector Rate of Rise", unit: "Nos", price: 1650, aliases: ["heat sensor", "ror detector"] },
  { sku: "MCP-RED", name: "Manual Call Point Red", unit: "Nos", price: 1400, aliases: ["break glass", "call point"] },
  { sku: "FAP-04Z", name: "Fire Alarm Control Panel 4 Zone", unit: "Nos", price: 38000, aliases: ["fire alarm panel 4 zone", "facp 4 zone"] },
  { sku: "FAP-08Z", name: "Fire Alarm Control Panel 8 Zone", unit: "Nos", price: 56000, aliases: ["fire alarm panel 8 zone", "facp 8 zone"] },
  { sku: "SNB-24", name: "Sounder Beacon 24V", unit: "Nos", price: 2900, aliases: ["hooter strobe", "sounder strobe"] },
  { sku: "EL-LED", name: "Emergency Light LED Twin", unit: "Nos", price: 3200, aliases: ["emergency lamp"] },
  { sku: "EXIT-LED", name: "Exit Sign LED", unit: "Nos", price: 2600, aliases: ["exit light", "exit board"] },
  { sku: "HR-30M", name: "Fire Hose Reel 30 m", unit: "Nos", price: 24500, aliases: ["hose reel 30m", "hose reel"] },
  { sku: "FH-63", name: "Fire Hose Pipe 63 mm x 15 m", unit: "Nos", price: 9500, aliases: ["hose pipe 2.5 inch", "canvas hose"] },
  { sku: "LV-63", name: "Landing Valve 63 mm", unit: "Nos", price: 11200, aliases: ["landing valve 2.5 inch"] },
  { sku: "SPK-PEN", name: "Sprinkler Head Pendent 68°C", unit: "Nos", price: 650, aliases: ["sprinkler pendent", "pendant sprinkler"] },
  { sku: "SPK-UPR", name: "Sprinkler Head Upright 68°C", unit: "Nos", price: 650, aliases: ["sprinkler upright"] },
  { sku: "CAB-FR15", name: "Fire Rated Cable 2 Core 1.5 mm (100 m)", unit: "Roll", price: 21000, aliases: ["fire resistant cable 1.5mm", "fr cable 1.5"] },
  { sku: "HLM-YEL", name: "Safety Helmet Yellow", unit: "Nos", price: 900, aliases: ["hard hat yellow"] },
  { sku: "GLV-PAIR", name: "Safety Gloves (Pair)", unit: "Pair", price: 280, aliases: ["hand gloves"] },
  { sku: "VST-REF", name: "Reflective Safety Vest", unit: "Nos", price: 650, aliases: ["hi vis jacket", "reflective jacket"] },
  { sku: "SHO-STL", name: "Safety Shoes Steel Toe", unit: "Pair", price: 4800, aliases: ["safety boots"] },
  { sku: "FAK-STD", name: "First Aid Kit Standard", unit: "Nos", price: 3500, aliases: ["first aid box"] },
  { sku: "SIGN-EXT", name: "Fire Extinguisher Sign Board", unit: "Nos", price: 450, aliases: ["extinguisher sign"] },
  { sku: "CAB-EXT", name: "Fire Extinguisher Cabinet Single", unit: "Nos", price: 6500, aliases: ["extinguisher box"] },
];

export type Method = "cache" | "fuzzy" | "llm";

export type QuoteLine = {
  lineNo: number;
  input: string;
  qty: number;
  method: Method;
  product: Product | null;
  confidence: number;
};

const UNIT_WORDS = "nos|no|pcs|pc|piece|pieces|units|unit|qty|pair|pairs|roll|rolls|set|sets|x";

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/(\d)\s*(kg|kgs)\b/g, "$1 kg")
    .replace(/(\d)\s*(ltr|litre|liter|l)\b/g, "$1 l")
    .replace(/(\d)\s*(mm)\b/g, "$1 mm")
    .replace(/(\d)\s*(m|mtr|meter|metre)\b/g, "$1 m")
    .replace(/\bco-?2\b/g, "co2")
    .replace(/[^a-z0-9.\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Split an inquiry into product lines and pull out quantities. */
export function parseInquiry(text: string): { input: string; qty: number; query: string }[] {
  const raw = text
    .split(/\n|;/)
    .map((l) => l.trim())
    .filter(Boolean);

  const out: { input: string; qty: number; query: string }[] = [];
  for (const line of raw) {
    let s = line.replace(/^\s*(\d+[.)]|[-*•])\s+/, "");
    if (!/[a-z]/i.test(s)) continue;
    // Sign-off ke baad sirf naam/signature hota hai
    if (/^(regards|best regards|thanks|thank you|sincerely)\b/i.test(s)) break;
    if (/^(dear|hi|hello|please|kindly|sir|salam|assalam)/i.test(s) && !/\d/.test(s)) continue;
    if (/:\s*$/.test(s) && !/\d/.test(s)) continue;
    if (!/\d/.test(s) && s.trim().split(/\s+/).length < 2) continue;

    let qty = 1;
    const patterns: RegExp[] = [
      new RegExp(`\\bqty\\s*[:=-]?\\s*(\\d+)`, "i"),
      new RegExp(`(\\d+)\\s*(?:${UNIT_WORDS})\\b`, "i"),
      new RegExp(`^(\\d+)\\s+(?=[a-z])`, "i"),
      new RegExp(`[-–:]\\s*(\\d+)\\s*$`, "i"),
      new RegExp(`\\bx\\s*(\\d+)\\b`, "i"),
      new RegExp(`\\s(\\d+)\\s*$`, "i"),
    ];
    for (const p of patterns) {
      const m = s.match(p);
      if (m) {
        const n = parseInt(m[1], 10);
        if (n > 0 && n < 100000) {
          qty = n;
          s = s.replace(m[0], " ");
          break;
        }
      }
    }
    const query = normalize(s);
    if (query.length < 2) continue;
    out.push({ input: line, qty, query });
  }
  return out;
}

const STOP = new Set(["of", "the", "and", "for", "with", "type", "required", "need", "please", "quote", "rate", "price", "new", "fire"]);

function singular(t: string): string {
  return t.length > 3 && t.endsWith("s") && !t.endsWith("ss") ? t.slice(0, -1) : t;
}

function tokens(s: string): string[] {
  return normalize(s).split(" ").filter((t) => t && !STOP.has(t)).map(singular);
}

/** Sizes such as "6 kg", "30 m", "4" — number plus unit when there is one. */
function sizes(s: string): { n: string; unit: string }[] {
  const out: { n: string; unit: string }[] = [];
  for (const m of normalize(s).matchAll(/(\d+(?:\.\d+)?)\s*(kg|l|mm|m)?\b/g)) {
    out.push({ n: String(parseFloat(m[1])), unit: m[2] || "" });
  }
  return out;
}

/** Token overlap score in 0..1, with a penalty when sizes/capacities disagree. */
export function similarity(query: string, candidate: string): number {
  const q = tokens(query);
  const c = new Set(tokens(candidate));
  if (!q.length || !c.size) return 0;
  let hit = 0;
  for (const t of q) {
    if (c.has(t)) hit += 1;
    else if ([...c].some((x) => x.length > 3 && (x.startsWith(t) || t.startsWith(x)))) hit += 0.6;
  }
  let score = hit / Math.max(q.length, Math.min(c.size, q.length + 2));
  const qn = sizes(query);
  const cn = sizes(candidate);
  if (qn.length && cn.length) {
    const agree = qn.some((a) => cn.some((b) => a.n === b.n && (!a.unit || !b.unit || a.unit === b.unit)));
    score = agree ? Math.min(1, score + 0.15) : score * 0.4;
  }
  return score;
}

/** Session cache — the second time the same phrase is quoted it is an instant lookup. */
const sessionCache = new Map<string, string>();

function aliasHit(query: string): Product | null {
  for (const p of CATALOGUE) {
    const names = [p.name, ...(p.aliases || [])].map(normalize);
    if (names.includes(query)) return p;
  }
  const sku = sessionCache.get(query);
  return sku ? CATALOGUE.find((p) => p.sku === sku) || null : null;
}

export const FUZZY_THRESHOLD = 0.55;

export function buildQuote(text: string): QuoteLine[] {
  const lines = parseInquiry(text);
  return lines.map((l, i) => {
    const cached = aliasHit(l.query);
    if (cached) {
      return { lineNo: i + 1, input: l.input, qty: l.qty, method: "cache", product: cached, confidence: 1 };
    }
    let best: Product | null = null;
    let bestScore = 0;
    for (const p of CATALOGUE) {
      const score = Math.max(similarity(l.query, p.name), ...(p.aliases || []).map((a) => similarity(l.query, a)));
      if (score > bestScore) {
        bestScore = score;
        best = p;
      }
    }
    if (best && bestScore >= FUZZY_THRESHOLD) {
      sessionCache.set(l.query, best.sku);
      return { lineNo: i + 1, input: l.input, qty: l.qty, method: "fuzzy", product: best, confidence: bestScore };
    }
    return { lineNo: i + 1, input: l.input, qty: l.qty, method: "llm", product: null, confidence: bestScore };
  });
}

export const SAMPLE_INQUIRIES: { label: string; text: string }[] = [
  {
    label: "Factory inquiry",
    text: `Dear Sir,
Please send your best rates for the following:
1. DCP 6kg extinguisher - 20 nos
2. CO2 5 kg fire extinguisher qty 6
3. Smoke detectors 40 pcs
4. Manual call point x 8
5. Fire alarm panel 4 zone - 1
6. Emergency light LED 12 nos
7. Exit sign boards 10
Regards,
Procurement`,
  },
  {
    label: "Site safety list",
    text: `need quotation:
safety helmet yellow 50
hand gloves 100 pair
reflective jacket 50
safety boots 30 pairs
first aid box 5
fire blanket 4
hose reel 30m - 2
water mist extinguisher 6 ltr - 3`,
  },
];
