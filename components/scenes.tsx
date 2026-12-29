import type { ReactNode } from "react";
import { Frame } from "./glasses";

// Illustrations for client work under NDA: they show what the product does, never the product itself.
const INK = "#2a1610";
const LEAF = "#d3e24b";
const BLUE = "#2340ff";
const RED = "#ff5b3a";
const PINK = "#ffc4dc";
const SKY = "#a9d6ff";

function Scene({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 520 400" preserveAspectRatio="xMidYMid slice" className="scene h-full w-full" aria-hidden>
      {children}
    </svg>
  );
}

/** One request, handed out to specialist agents. */
function Agents() {
  const agents = [
    [376, 82, LEAF], [384, 200, PINK], [376, 318, SKY],
  ] as const;
  return (
    <Scene>
      <rect width="520" height="400" fill={BLUE} />
      {agents.map(([x, y], i) => (
        <path key={i} className="flow" d={`M200 200C300 200 270 ${y} ${x} ${y}`} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 16" />
      ))}
      <rect x="98" y="118" width="160" height="164" rx="30" fill="#fff" />
      <path d="M128 274v44l46-40z" fill="#fff" />
      {[34, 70, 104, 58, 88, 40].map((h, i) => (
        <rect key={i} className="pulse" style={{ animationDelay: `${-i * 0.35}s` }} x={118 + i * 21} y={200 - h / 2} width="12" height={h} rx="6" fill={INK} />
      ))}
      {agents.map(([x, y, fill], i) => (
        <g key={fill} className="bob" style={{ animationDelay: `${-i * 1.3}s` }}>
          <circle cx={x} cy={y} r="42" fill={fill} />
          <circle cx={x - 15} cy={y - 4} r="7" fill={INK} />
          <circle cx={x + 15} cy={y - 4} r="7" fill={INK} />
          <path d={`M${x - 13} ${y + 15}q13 11 26 0`} fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
    </Scene>
  );
}

/** Rain arrives over the field, and the crop carries on. */
function Farm() {
  return (
    <Scene>
      <rect width="520" height="400" fill={SKY} />
      <circle cx="366" cy="104" r="50" fill={RED} />
      <path d="M0 236q130-52 270-14t250-10v188H0z" fill={LEAF} />
      <path d="M0 300q150-40 270-20t250-6v126H0z" fill="#8a4a2f" />
      <path d="M0 340q150-34 270-18t250-6M0 380q150-30 270-16t250-6" fill="none" stroke={INK} strokeWidth="6" />
      {[70, 160, 250, 340, 430].map((x, i) => (
        <g key={x} className="sway" style={{ animationDelay: `${-i * 0.7}s`, transformOrigin: "50% 100%" }}>
          <path d={`M${x} 312v-74`} stroke={INK} strokeWidth="7" strokeLinecap="round" />
          <path d={`M${x} 276c-34 0-40-20-40-34 26 0 40 12 40 34zM${x} 258c34 0 40-20 40-34-26 0-40 12-40 34z`} fill="#5d8f1e" />
        </g>
      ))}
      <g className="bob">
        <path d="M96 138a34 34 0 0 1 8-66 48 48 0 0 1 90-6 38 38 0 0 1 12 72z" fill="#fff" />
        <path d="M112 156l-8 26M150 156l-8 26M188 156l-8 26" stroke={BLUE} strokeWidth="8" strokeLinecap="round" />
      </g>
    </Scene>
  );
}

/** A resume being read and marked. */
function Resume() {
  return (
    <Scene>
      <rect width="520" height="400" fill={RED} />
      <g transform="rotate(-5 220 220)">
        <rect x="110" y="46" width="230" height="330" rx="16" fill="#fff" />
        <circle cx="156" cy="96" r="24" fill={BLUE} />
        <path d="M196 86h96M196 108h60" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        {[156, 190, 224, 258, 292, 326].map((y, i) => (
          <path key={y} d={`M136 ${y}h${[176, 140, 160, 110, 172, 128][i]}`} stroke={i % 3 ? "#dcd6d3" : INK} strokeWidth="9" strokeLinecap="round" />
        ))}
        <rect className="grow" x="130" y="212" width="172" height="24" rx="8" fill={LEAF} />
      </g>
      <g transform="translate(-22 0)"><g className="bob">
        <circle cx="374" cy="268" r="72" fill={INK} />
        <circle cx="374" cy="268" r="52" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="13" />
        <path d="M374 216a52 52 0 1 1-49 35" fill="none" stroke={LEAF} strokeWidth="13" strokeLinecap="round" />
        <path d="m352 268 16 17 30-34" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      </g></g>
    </Scene>
  );
}

/** Work orders moving across a board, from one location to the next. */
function WorkOrders() {
  return (
    <Scene>
      <rect width="520" height="400" fill={LEAF} />
      {[40, 190, 340].map((x, i) => (
        <g key={x}>
          <rect x={x} y="60" width="140" height="400" rx="18" fill="#fff" />
          <path d={`M${x + 22} 92h${60 + i * 12}`} stroke={INK} strokeWidth="10" strokeLinecap="round" />
          <rect x={x + 14} y={i === 1 ? 210 : 260} width="112" height="60" rx="12" fill={[SKY, PINK, SKY][i]} />
          <path d={`M${x + 30} ${i === 1 ? 240 : 290}h56`} stroke={INK} strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
      <g className="hop">
        <rect x="54" y="118" width="112" height="78" rx="12" fill={BLUE} />
        <circle cx="80" cy="144" r="11" fill={LEAF} />
        <path d="M100 144h46M72 174h70" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      </g>
    </Scene>
  );
}

/** One shelf, two prices: trade and retail. */
function Pricing() {
  return (
    <Scene>
      <rect width="520" height="400" fill={PINK} />
      <path d="M0 74h520" stroke={INK} strokeWidth="12" />
      {[
        { x: 160, fill: BLUE, text: "B2B", color: "#fff", delay: "0s" },
        { x: 360, fill: RED, text: "B2C", color: INK, delay: "-1.6s" },
      ].map((t) => (
        <g key={t.text} className="sway" style={{ animationDelay: t.delay }}>
          <path d={`M${t.x} 74v60`} stroke={INK} strokeWidth="5" />
          <path d={`M${t.x} 122l72 54v132a14 14 0 0 1-14 14h-116a14 14 0 0 1-14-14V176z`} fill={t.fill} />
          <circle cx={t.x} cy="160" r="11" fill={PINK} />
          <text x={t.x} y="262" textAnchor="middle" fontSize="50" fontWeight="850" fill={t.color} style={{ fontFamily: "var(--font-display)" }}>
            {t.text}
          </text>
        </g>
      ))}
    </Scene>
  );
}

/** A boat waiting at the marina. */
function Marina() {
  const wave = "M-20 0q30-22 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0V260H-20z";
  return (
    <Scene>
      <rect width="520" height="400" fill={SKY} />
      <circle cx="392" cy="120" r="58" fill={RED} />
      <g transform="translate(0 262)"><path className="drift" d={wave} fill="#5f86ff" /></g>
      <g className="bob">
        <path d="M250 82v190" stroke={INK} strokeWidth="8" />
        <path d="M242 96v140H142z" fill="#fff" />
        <path d="M260 116v120h72z" fill={LEAF} />
        <path d="M130 262h250l-36 56H172z" fill={INK} />
        <path d="M140 278h230" stroke="#fff" strokeWidth="6" />
      </g>
      <g transform="translate(0 312)"><path className="drift" style={{ animationDuration: "4.5s" }} d={wave} fill={BLUE} /></g>
    </Scene>
  );
}

/** A project plan rebalancing itself. */
function Planning() {
  const bars = [
    [90, 210, BLUE], [170, 250, RED], [120, 160, SKY], [260, 200, PINK], [210, 130, LEAF],
  ] as const;
  return (
    <Scene>
      <rect width="520" height="400" fill="#fff" />
      <path d="M150 0v400M250 0v400M350 0v400M450 0v400" stroke={INK} strokeOpacity=".15" strokeWidth="3" />
      {bars.map(([x, w, fill], i) => (
        <g key={i}>
          <circle cx="44" cy={66 + i * 66} r="20" fill={fill} />
          <circle cx="44" cy={60 + i * 66} r="7" fill={INK} />
          <path d={`M32 ${78 + i * 66}a12 10 0 0 1 24 0z`} fill={INK} />
          <rect className="grow" style={{ animationDelay: `${-i * 1.1}s` }} x={x} y={46 + i * 66} width={w} height="40" rx="20" fill={fill} />
        </g>
      ))}
      <path d="M330 0v400" stroke={INK} strokeWidth="5" />
      <circle cx="330" cy="14" r="12" fill={INK} />
    </Scene>
  );
}

/** Tickets for EventHive. */
function Tickets() {
  const ticket = "M0 0h270a0 0 0 0 1 0 0v44a22 22 0 0 0 0 44v44H0V88a22 22 0 0 0 0-44z";
  return (
    <Scene>
      <rect width="520" height="400" fill={BLUE} />
      {[
        { t: "translate(150 70) rotate(9)", fill: PINK, d: "0s" },
        { t: "translate(96 196) rotate(-8)", fill: LEAF, d: "-2s" },
      ].map((k) => (
        <g key={k.fill} transform={k.t}>
          <g className="bob" style={{ animationDelay: k.d }}>
            <path d={ticket} fill={k.fill} />
            <path d="M196 12v108" stroke={INK} strokeWidth="4" strokeDasharray="8 8" />
            <text x="26" y="66" fontSize="30" fontWeight="850" fill={INK} style={{ fontFamily: "var(--font-display)" }}>Admit</text>
            <text x="26" y="98" fontSize="30" fontWeight="850" fill={INK} style={{ fontFamily: "var(--font-display)" }}>one</text>
            <path d="M216 34v64M226 34v64M238 34v64M246 34v64" stroke={INK} strokeWidth="5" />
          </g>
        </g>
      ))}
    </Scene>
  );
}

function Specs() {
  return (
    <Scene>
      <rect width="520" height="400" fill={LEAF} />
      <g transform="translate(26 114) scale(.78)">
        <g className="bob">
          <Frame />
        </g>
      </g>
    </Scene>
  );
}

const SCENES: Record<string, () => ReactNode> = {
  "AI Agents": Agents,
  "AI and Agriculture": Farm,
  "AI and Careers": Resume,
  "SaaS Platform": WorkOrders,
  "E-commerce": Pricing,
  Hospitality: Marina,
  "AI and Resource Planning": Planning,
  "Event Management": Tickets,
  Portfolio: Specs,
};

export function ProjectScene({ category }: { category: string }) {
  const Drawing = SCENES[category] ?? Specs;
  return <Drawing />;
}
