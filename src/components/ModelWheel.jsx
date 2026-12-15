import { motion } from "framer-motion";

const STEP_LAYOUT = [
  { nummer: 1, cx: 180, cy: 68, solidWhenInactive: true },
  { nummer: 2, cx: 286.5, cy: 145.5, solidWhenInactive: false },
  { nummer: 3, cx: 243, cy: 270.5, solidWhenInactive: false },
  { nummer: 4, cx: 117, cy: 270.5, solidWhenInactive: false },
  { nummer: 5, cx: 73.5, cy: 145.5, solidWhenInactive: false },
];

// Pijlen over de ring (r = 112, gelijk aan de afstand van de stappen tot het midden),
// met de klok mee van stap naar stap. De pijl van Volhouden naar Zien is gestippeld:
// het proces is cyclisch.
const RING = { cx: 180, cy: 180, r: 112 };
const MARGE_GRADEN = 21;

function puntOpRing(graden) {
  const rad = (graden * Math.PI) / 180;
  return [RING.cx + RING.r * Math.cos(rad), RING.cy + RING.r * Math.sin(rad)];
}

const ARROWS = [0, 1, 2, 3, 4].map((i) => {
  const start = -90 + i * 72 + MARGE_GRADEN;
  const eind = -90 + (i + 1) * 72 - MARGE_GRADEN;
  const [x1, y1] = puntOpRing(start);
  const [x2, y2] = puntOpRing(eind);
  return {
    d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${RING.r} ${RING.r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`,
    gestippeld: i === 4,
  };
});

const DASH_LINES = [
  [180, 180, 180, 68],
  [180, 180, 286.5, 145.5],
  [180, 180, 243, 270.5],
  [180, 180, 117, 270.5],
  [180, 180, 73.5, 145.5],
];

function stepStyle(stap, layout, isActive) {
  const solid = isActive || layout.solidWhenInactive;
  return {
    fill: solid ? stap.kleur : stap.kleurLicht,
    stroke: solid && layout.solidWhenInactive && !isActive ? "none" : stap.kleur,
    strokeWidth: solid && layout.solidWhenInactive && !isActive ? 0 : isActive ? 2.8 : 2.5,
    text: solid && (isActive || layout.solidWhenInactive) ? "#ffffff" : stap.kleur,
  };
}

export default function ModelWheel({
  stappen,
  activeStepNumber,
  onStepSelect,
  kern,
  kernSub,
  kernLine1,
  kernLine2,
  ariaLabel,
}) {
  return (
    <svg viewBox="0 0 360 360" role="img" aria-label={ariaLabel} className="h-auto w-full">
      <defs>
        <marker id="mv-arrow" markerWidth="5" markerHeight="5" refX="3.5" refY="2.5" orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L5,2.5 L0,5 Z" fill="#b9b1a5" />
        </marker>
      </defs>

      <rect width="360" height="360" fill="#fdfcfa" rx="12" />
      <circle cx="180" cy="180" r="112" fill="none" stroke="#ebe6dd" strokeWidth="1" />

      {DASH_LINES.map(([x1, y1, x2, y2]) => (
        <line
          key={`${x1}-${x2}`}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#d5cfc6"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
      ))}

      {ARROWS.map(({ d, gestippeld }) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="#b9b1a5"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={gestippeld ? "5 5" : undefined}
          markerEnd="url(#mv-arrow)"
        />
      ))}

      <g aria-hidden="true">
        <circle cx="180" cy="180" r="46" fill="#eeedfe" stroke="#534ab7" strokeWidth="2.5" />
        <text textAnchor="middle" fill="#534ab7" fontFamily="Instrument Sans, Arial, sans-serif">
          <tspan x="180" y="168" fontSize="15" fontWeight="700">
            {kern}
          </tspan>
          <tspan x="180" dy="14" fontSize="9.5" fontWeight="500">
            {kernSub}
          </tspan>
          <tspan x="180" dy="11" fontSize="7.5" fontWeight="400">
            {kernLine1}
          </tspan>
          <tspan x="180" dy="10" fontSize="7.5" fontWeight="400">
            {kernLine2}
          </tspan>
        </text>
      </g>

      {STEP_LAYOUT.map((layout) => {
        const stap = stappen.find((s) => s.nummer === layout.nummer);
        if (!stap) return null;

        const isActive = activeStepNumber === layout.nummer;
        const style = stepStyle(stap, layout, isActive);

        return (
          <motion.g
            key={layout.nummer}
            role="button"
            tabIndex={0}
            aria-label={`${layout.nummer}. ${stap.naam}`}
            aria-pressed={isActive}
            onClick={() => onStepSelect(layout.nummer)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onStepSelect(layout.nummer);
              }
            }}
            className="cursor-pointer outline-none"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <circle
              cx={layout.cx}
              cy={layout.cy}
              r="32"
              fill={style.fill}
              stroke={style.stroke}
              strokeWidth={style.strokeWidth}
            />
            <text textAnchor="middle" fill={style.text} fontFamily="Instrument Sans, Arial, sans-serif" pointerEvents="none">
              <tspan x={layout.cx} y={layout.cy - 4} fontSize="13" fontWeight="600">
                {layout.nummer}
              </tspan>
              <tspan x={layout.cx} dy="14" fontSize="11" fontWeight="500">
                {stap.naam}
              </tspan>
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}
