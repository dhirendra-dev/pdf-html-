export type DiagramId =
  | "scale"
  | "atom"
  | "line"
  | "cell"
  | "field"
  | "voltaic"
  | "transform"
  | "helix";

const label = "fill-ink font-serif text-sm";

export function Diagram({ id }: { id: DiagramId }) {
  switch (id) {
    case "scale":
      return <Scale />;
    case "atom":
      return <Atom />;
    case "line":
      return <Line />;
    case "cell":
      return <Cell />;
    case "field":
      return <Field />;
    case "voltaic":
      return <Voltaic />;
    case "transform":
      return <Transform />;
    case "helix":
      return <Helix />;
  }
}

function Scale() {
  const x0 = 36;
  const mm = 11;
  const ticks = [];
  for (let i = 0; i <= 50; i += 1) {
    const x = x0 + i * mm;
    const major = i % 10 === 0;
    const mid = i % 5 === 0;
    const h = major ? 26 : mid ? 16 : 9;
    ticks.push(
      <line
        key={i}
        x1={x}
        x2={x}
        y1={118}
        y2={118 + h}
        className="stroke-ink"
        strokeWidth={major ? 1.6 : 1}
      />,
    );
  }
  const mark = x0 + 25 * mm;
  return (
    <svg viewBox="0 0 640 230" role="img" className="h-auto w-full" aria-label="A scale reading 2.50 centimetres. The smallest division is one millimetre.">
      <line x1={x0} x2={x0 + 50 * mm} y1={118} y2={118} className="stroke-ink" strokeWidth="1.6" />
      {ticks}
      {Array.from({ length: 6 }, (_, n) => (
        <text key={n} x={x0 + n * 10 * mm} y={168} textAnchor="middle" className={label}>
          {n}
        </text>
      ))}
      <text x={320} y={196} textAnchor="middle" className="fill-muted font-serif text-xs">
        centimetres
      </text>
      <line x1={mark} x2={mark} y1={78} y2={150} className="stroke-pen" strokeWidth="2" />
      <text x={mark} y={64} textAnchor="middle" className="fill-pen font-serif text-sm">
        2.50 cm
      </text>
    </svg>
  );
}

function Atom() {
  return (
    <svg viewBox="0 0 640 340" role="img" className="h-auto w-full" aria-label="Bohr model of hydrogen-like orbits. The nucleus is at the centre. Electrons sit on shells n equals 1, 2 and 3.">
      <ellipse cx="300" cy="170" rx="58" ry="22" className="fill-none stroke-ink" strokeWidth="1.4" />
      <ellipse cx="300" cy="170" rx="112" ry="44" className="fill-none stroke-ink" strokeWidth="1.4" />
      <ellipse cx="300" cy="170" rx="168" ry="70" className="fill-none stroke-ink" strokeWidth="1.4" />
      <circle cx="300" cy="170" r="16" className="fill-pen" />
      <circle cx="358" cy="170" r="6" className="fill-ink" />
      <circle cx="412" cy="170" r="6" className="fill-ink" />
      <circle cx="468" cy="170" r="6" className="fill-ink" />
      <text x="300" y="176" textAnchor="middle" className="fill-paper font-serif text-xs">
        +
      </text>
      <text x="300" y="78" textAnchor="middle" className={label}>
        n = 3
      </text>
      <text x="300" y="112" textAnchor="middle" className={label}>
        n = 2
      </text>
      <text x="300" y="142" textAnchor="middle" className={label}>
        n = 1
      </text>
      <text x="520" y="176" className={label}>
        electron
      </text>
      <text x="300" y="280" textAnchor="middle" className="fill-muted font-serif text-sm">
        Energy becomes less negative as n grows
      </text>
    </svg>
  );
}

function Line() {
  return (
    <svg viewBox="0 0 640 320" role="img" className="h-auto w-full" aria-label="A straight line crossing the y-axis at 2 and the x-axis at 3. A slope triangle shows rise minus 2 for a run of 3.">
      <line x1="70" y1="40" x2="70" y2="270" className="stroke-ink" strokeWidth="1.4" />
      <line x1="70" y1="210" x2="560" y2="210" className="stroke-ink" strokeWidth="1.4" />
      <line x1="70" y1="90" x2="430" y2="270" className="stroke-pen" strokeWidth="2" />
      <polyline points="70,90 250,90 250,210" className="fill-none stroke-ink" strokeWidth="1.2" strokeDasharray="4 4" />
      <text x="78" y="36" className={label}>
        y
      </text>
      <text x="568" y="216" className={label}>
        x
      </text>
      <text x="48" y="94" textAnchor="end" className={label}>
        2
      </text>
      <text x="430" y="232" textAnchor="middle" className={label}>
        3
      </text>
      <text x="150" y="82" className="fill-pen font-serif text-sm">
        slope = −2/3
      </text>
      <text x="250" y="300" textAnchor="middle" className="fill-muted font-serif text-sm">
        intercept form: x/3 + y/2 = 1
      </text>
    </svg>
  );
}

function Cell() {
  return (
    <svg viewBox="0 0 640 400" role="img" className="h-auto w-full" aria-label="An animal cell. Labels mark the nucleus, mitochondrion, endoplasmic reticulum and Golgi stack inside the plasma membrane.">
      <rect x="24" y="28" width="592" height="300" rx="120" className="fill-sheet stroke-ink" strokeWidth="2" />
      <ellipse cx="250" cy="170" rx="78" ry="62" className="fill-pen-soft stroke-pen" strokeWidth="1.8" />
      <circle cx="268" cy="160" r="16" className="fill-pen" />
      <text x="250" y="250" textAnchor="middle" className={label}>
        nucleus
      </text>
      <ellipse cx="470" cy="120" rx="46" ry="22" transform="rotate(-28 470 120)" className="fill-none stroke-ink" strokeWidth="1.6" />
      <ellipse cx="470" cy="120" rx="28" ry="10" transform="rotate(-28 470 120)" className="fill-none stroke-ink" strokeWidth="1.2" />
      <text x="500" y="86" className={label}>
        mitochondrion
      </text>
      <path d="M150 120 C170 100 190 140 210 112 S250 96 270 120" className="fill-none stroke-ink" strokeWidth="1.3" />
      <path d="M146 132 C168 112 188 152 210 124 S252 108 274 132" className="fill-none stroke-ink" strokeWidth="1.3" />
      <text x="120" y="92" className={label}>
        ER
      </text>
      <rect x="400" y="200" width="36" height="8" className="fill-none stroke-ink" />
      <rect x="408" y="212" width="36" height="8" className="fill-none stroke-ink" />
      <rect x="416" y="224" width="36" height="8" className="fill-none stroke-ink" />
      <text x="468" y="230" className={label}>
        Golgi
      </text>
      <text x="320" y="360" textAnchor="middle" className="fill-muted font-serif text-sm">
        plasma membrane — the outer boundary
      </text>
    </svg>
  );
}

function Field() {
  const cx = 300;
  const cy = 168;
  const lines = [];
  for (let i = 0; i < 8; i += 1) {
    const a = (Math.PI / 4) * i;
    const x2 = cx + Math.cos(a) * 150;
    const y2 = cy + Math.sin(a) * 110;
    const xm = cx + Math.cos(a) * 96;
    const ym = cy + Math.sin(a) * 70;
    lines.push(
      <g key={i}>
        <line x1={cx} y1={cy} x2={x2} y2={y2} className="stroke-ink" strokeWidth="1.3" />
        <polygon
          points={arrow(xm, ym, a)}
          className="fill-ink"
        />
      </g>,
    );
  }
  return (
    <svg viewBox="0 0 640 330" role="img" className="h-auto w-full" aria-label="Electric field lines leaving a positive point charge and spreading outward. The lines do not cross.">
      {lines}
      <circle cx={cx} cy={cy} r="22" className="fill-pen" />
      <text x={cx} y={cy + 5} textAnchor="middle" className="fill-paper font-serif text-base">
        +
      </text>
      <text x="320" y="308" textAnchor="middle" className="fill-muted font-serif text-sm">
        field of an isolated positive charge
      </text>
    </svg>
  );
}

function arrow(x: number, y: number, angle: number) {
  const size = 7;
  const a1 = angle + Math.PI - 0.45;
  const a2 = angle + Math.PI + 0.45;
  const x1 = x + Math.cos(a1) * size;
  const y1 = y + Math.sin(a1) * size;
  const x2 = x + Math.cos(a2) * size;
  const y2 = y + Math.sin(a2) * size;
  return `${x},${y} ${x1},${y1} ${x2},${y2}`;
}

function Voltaic() {
  return (
    <svg viewBox="0 0 640 320" role="img" className="h-auto w-full" aria-label="A zinc-copper cell. Electrons travel in the wire from the zinc anode to the copper cathode. A salt bridge joins the two beakers.">
      <path d="M80 150 H250" className="stroke-ink" strokeWidth="1.6" fill="none" />
      <path d="M390 150 H560" className="stroke-ink" strokeWidth="1.6" fill="none" />
      <path d="M250 150 V70 H390 V150" className="stroke-ink" strokeWidth="1.6" fill="none" />
      <circle cx="320" cy="70" r="22" className="fill-sheet stroke-ink" strokeWidth="1.6" />
      <text x="320" y="76" textAnchor="middle" className={label}>
        V
      </text>
      <path d="M150 250 Q320 120 490 250" className="fill-none stroke-pen" strokeWidth="1.6" />
      <rect x="70" y="168" width="150" height="110" rx="8" className="fill-sheet stroke-ink" strokeWidth="1.6" />
      <rect x="420" y="168" width="150" height="110" rx="8" className="fill-sheet stroke-ink" strokeWidth="1.6" />
      <line x1="120" y1="150" x2="120" y2="250" className="stroke-ink" strokeWidth="3" />
      <line x1="520" y1="150" x2="520" y2="250" className="stroke-pen" strokeWidth="3" />
      <text x="145" y="210" className={label}>
        Zn
      </text>
      <text x="460" y="210" className={label}>
        Cu
      </text>
      <text x="145" y="300" className="fill-muted font-serif text-xs">
        anode, oxidation
      </text>
      <text x="430" y="300" className="fill-muted font-serif text-xs">
        cathode, reduction
      </text>
      <text x="250" y="128" className="fill-pen font-serif text-sm">
        e−
      </text>
      <polygon points="230,146 242,150 230,154" className="fill-pen" />
    </svg>
  );
}

function Transform() {
  return (
    <svg viewBox="0 0 640 320" role="img" className="h-auto w-full" aria-label="A unit square mapped by a matrix to a parallelogram. The area scale is the determinant.">
      <line x1="80" y1="40" x2="80" y2="270" className="stroke-ink" strokeWidth="1.3" />
      <line x1="80" y1="230" x2="580" y2="230" className="stroke-ink" strokeWidth="1.3" />
      <path d="M80 230 H200 V110 H80 Z" className="fill-none stroke-muted" strokeWidth="1.4" strokeDasharray="5 4" />
      <path d="M80 230 L200 230 L320 90 L160 110 Z" className="fill-pen-soft stroke-pen" strokeWidth="1.8" />
      <text x="130" y="252" textAnchor="middle" className="fill-muted font-serif text-xs">
        unit square
      </text>
      <text x="360" y="80" className="fill-pen font-serif text-sm">
        image
      </text>
      <text x="300" y="300" textAnchor="middle" className="fill-muted font-serif text-sm">
        columns of the matrix are the images of the basis vectors
      </text>
    </svg>
  );
}

function Helix() {
  const left: string[] = [];
  const right: string[] = [];
  const rungs = [];
  for (let i = 0; i <= 48; i += 1) {
    const x = 70 + i * 10;
    const y1 = 120 + Math.sin(i * 0.45) * 36;
    const y2 = 200 + Math.sin(i * 0.45 + Math.PI) * 36;
    left.push(`${i === 0 ? "M" : "L"} ${x} ${y1}`);
    right.push(`${i === 0 ? "M" : "L"} ${x} ${y2}`);
    if (i % 6 === 0) {
      rungs.push(<line key={i} x1={x} y1={y1} x2={x} y2={y2} className="stroke-ink" strokeWidth="1.2" />);
    }
  }
  return (
    <svg viewBox="0 0 640 300" role="img" className="h-auto w-full" aria-label="A schematic DNA double helix. The two strands run in opposite directions. Base pairs join them.">
      <path d={left.join(" ")} className="fill-none stroke-pen" strokeWidth="2.2" />
      <path d={right.join(" ")} className="fill-none stroke-ink" strokeWidth="2.2" />
      {rungs}
      <text x="48" y="90" className="fill-pen font-serif text-sm">
        5′
      </text>
      <text x="560" y="250" className="fill-pen font-serif text-sm">
        3′
      </text>
      <text x="48" y="250" className={label}>
        3′
      </text>
      <text x="560" y="90" className={label}>
        5′
      </text>
      <text x="320" y="284" textAnchor="middle" className="fill-muted font-serif text-sm">
        A pairs with T · G pairs with C
      </text>
    </svg>
  );
}
