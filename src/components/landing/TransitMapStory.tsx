import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Check, Navigation, Radio, Route, Timer } from "lucide-react";
import { useMemo, useRef } from "react";

type Stop = {
  name: string;
  x: number;
  y: number;
};

const stops: Stop[] = [
  { name: "Gongabu Bus Park", x: 178, y: 126 },
  { name: "Balaju", x: 230, y: 188 },
  { name: "Sorhakhutte", x: 314, y: 234 },
  { name: "Lainchaur", x: 392, y: 284 },
  { name: "Putalisadak", x: 486, y: 334 },
  { name: "New Baneshwor", x: 570, y: 404 },
  { name: "Koteshwor", x: 662, y: 458 },
  { name: "Suryabinayak", x: 770, y: 532 },
];

const storySteps = [
  {
    label: "01",
    title: "Start Your Journey",
    description: "Your trip begins at Gongabu Bus Park.",
  },
  {
    label: "02",
    title: "Route Discovery",
    description: "Yugo identifies the best route.",
  },
  {
    label: "03",
    title: "Live Tracking",
    description: "Follow your bus in real time.",
  },
  {
    label: "04",
    title: "Approaching Destination",
    description: "Receive accurate ETA updates.",
  },
  {
    label: "05",
    title: "Arrived",
    description: "Reach your destination with confidence.",
  },
];

const particles = [
  { x: 132, y: 112, d: 0 },
  { x: 740, y: 118, d: 0.4 },
  { x: 525, y: 165, d: 0.9 },
  { x: 284, y: 512, d: 1.2 },
  { x: 832, y: 382, d: 1.6 },
  { x: 106, y: 418, d: 2.1 },
  { x: 638, y: 562, d: 2.4 },
];

function routePathFromStops(items: Stop[]) {
  return items.reduce((path, stop, index) => {
    if (index === 0) return `M ${stop.x} ${stop.y}`;
    const previous = items[index - 1];
    const midX = (previous.x + stop.x) / 2;
    return `${path} C ${midX} ${previous.y}, ${midX} ${stop.y}, ${stop.x} ${stop.y}`;
  }, "");
}

function cumulativeRanges(items: Stop[]) {
  const distances = items.reduce<number[]>((acc, stop, index) => {
    if (index === 0) return [0];
    const previous = items[index - 1];
    const distance = Math.hypot(stop.x - previous.x, stop.y - previous.y);
    acc.push(acc[index - 1] + distance);
    return acc;
  }, []);

  const total = distances[distances.length - 1] || 1;
  return distances.map((distance) => distance / total);
}

function TransitNetwork() {
  return (
    <g opacity="0.36">
      <path
        d="M 68 156 C 210 104, 338 156, 464 112 S 712 96, 838 168"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="1"
      />
      <path
        d="M 84 484 C 226 410, 310 430, 442 386 S 690 306, 824 244"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="1"
      />
      <path
        d="M 138 72 C 192 260, 188 404, 278 578"
        fill="none"
        stroke="#475569"
        strokeWidth="1"
      />
      <path
        d="M 424 66 C 386 220, 438 360, 404 570"
        fill="none"
        stroke="#475569"
        strokeWidth="1"
      />
      <path
        d="M 728 60 C 636 198, 722 372, 662 590"
        fill="none"
        stroke="#475569"
        strokeWidth="1"
      />
      {[
        [120, 184],
        [244, 124],
        [374, 166],
        [516, 144],
        [682, 156],
        [786, 244],
        [162, 462],
        [344, 428],
        [520, 388],
        [732, 322],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#64748B" />
      ))}
    </g>
  );
}

function StopNode({ stop, active }: { stop: Stop; active: boolean }) {
  return (
    <g>
      <motion.circle
        cx={stop.x}
        cy={stop.y}
        r={active ? 15 : 9}
        fill={active ? "rgba(124,58,237,0.28)" : "rgba(148,163,184,0.16)"}
        animate={active ? { scale: [1, 1.3, 1], opacity: [0.8, 0.35, 0.8] } : undefined}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: `${stop.x}px ${stop.y}px` }}
      />
      <circle
        cx={stop.x}
        cy={stop.y}
        r="5.5"
        fill={active ? "#A78BFA" : "#CBD5E1"}
        stroke="#0B1020"
        strokeWidth="2"
      />
      <text x={stop.x + 12} y={stop.y - 10} fill="#E2E8F0" fontSize="12" fontWeight="600">
        {stop.name}
      </text>
    </g>
  );
}

export function TransitMapStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const routePath = useMemo(() => routePathFromStops(stops), []);
  const routeRanges = useMemo(() => cumulativeRanges(stops), []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const routeDraw = useTransform(scrollYProgress, [0.12, 0.42, 0.92], [0, 0.42, 1]);
  const busTravel = useTransform(scrollYProgress, [0.34, 0.72, 0.95], [0, 0.72, 1]);
  const busOpacity = useTransform(scrollYProgress, [0.28, 0.36], [0, 1]);
  const infoOpacity = useTransform(scrollYProgress, [0.66, 0.74], [0, 1]);
  const arrivedOpacity = useTransform(scrollYProgress, [0.88, 0.96], [0, 1]);
  const routeAheadOpacity = useTransform(scrollYProgress, [0.12, 0.42], [0, 0.35]);
  const routeGlowOpacity = useTransform(scrollYProgress, [0.86, 0.96], [0.55, 1]);
  const infoY = useTransform(infoOpacity, [0, 1], [24, 0]);
  const arrivedScale = useTransform(arrivedOpacity, [0, 1], [0.96, 1]);

  const busX = useSpring(useTransform(busTravel, routeRanges, stops.map((stop) => stop.x)), {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
  });
  const busY = useSpring(useTransform(busTravel, routeRanges, stops.map((stop) => stop.y)), {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
  });

  const cameraX = useSpring(
    useTransform(scrollYProgress, [0, 0.24, 0.5, 0.74, 1], [64, 28, -42, -116, -186]),
    { stiffness: 70, damping: 24, mass: 0.5 },
  );
  const cameraY = useSpring(
    useTransform(scrollYProgress, [0, 0.24, 0.5, 0.74, 1], [44, 22, -18, -68, -112]),
    { stiffness: 70, damping: 24, mass: 0.5 },
  );
  const cameraScale = useSpring(
    useTransform(scrollYProgress, [0, 0.24, 0.5, 0.74, 1], [1.14, 1.08, 1.03, 1.05, 1.12]),
    { stiffness: 70, damping: 24, mass: 0.5 },
  );

  return (
    <section ref={sectionRef} className="relative border-b border-border bg-[#070B1A]">
      <div className="container-x grid items-start gap-10 px-6 md:px-12 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="relative z-10">
          {storySteps.map((step) => (
            <article key={step.title} className="flex min-h-screen items-center py-24">
              <div className="max-w-md">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-violet-300">
                  {step.label}
                </p>
                <h2 className="mt-5 font-display text-5xl font-bold text-white md:text-6xl">
                  {step.title}
                </h2>
                <p className="mt-5 text-lg leading-8 text-slate-300">{step.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="sticky top-0 hidden h-screen items-center lg:flex">
          <div className="relative h-[82vh] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#080D22] shadow-[0_40px_100px_-46px_rgba(0,0,0,0.85)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(124,58,237,0.26),transparent_34%),radial-gradient(circle_at_78%_78%,rgba(20,184,166,0.16),transparent_36%)]" />
            <div className="absolute inset-x-8 top-8 z-10 flex items-center justify-between rounded-2xl border border-white/10 bg-white/8 px-5 py-4 text-white shadow-2xl backdrop-blur-xl">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Live route</p>
                <p className="mt-1 text-sm font-semibold">Gongabu Bus Park to Suryabinayak</p>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-emerald-400/12 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                <Radio className="h-3.5 w-3.5" />
                Live
              </div>
            </div>

            <motion.div
              className="absolute inset-0"
              style={{
                x: reduceMotion ? 0 : cameraX,
                y: reduceMotion ? 0 : cameraY,
                scale: reduceMotion ? 1 : cameraScale,
              }}
            >
              <svg viewBox="0 0 900 620" className="h-full w-full">
                <defs>
                  <filter id="route-glow" x="-35%" y="-35%" width="170%" height="170%">
                    <feGaussianBlur stdDeviation="7" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="route-gradient" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#A78BFA" />
                    <stop offset="0.5" stopColor="#7C3AED" />
                    <stop offset="1" stopColor="#14B8A6" />
                  </linearGradient>
                </defs>

                <rect width="900" height="620" fill="transparent" />
                <TransitNetwork />

                {particles.map((particle) => (
                  <motion.circle
                    key={`${particle.x}-${particle.y}`}
                    cx={particle.x}
                    cy={particle.y}
                    r="2"
                    fill="#C4B5FD"
                    initial={{ opacity: 0.18, y: 0 }}
                    animate={{ opacity: [0.16, 0.72, 0.16], y: [-8, 8, -8] }}
                    transition={{
                      duration: 4.8,
                      delay: particle.d,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ))}

                <motion.path
                  d={routePath}
                  fill="none"
                  stroke="#4338CA"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={routeAheadOpacity}
                />
                <motion.path
                  d={routePath}
                  fill="none"
                  stroke="url(#route-gradient)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={routeDraw}
                  opacity={routeGlowOpacity}
                  filter="url(#route-glow)"
                />
                <motion.path
                  d={routePath}
                  fill="none"
                  stroke="#EDE9FE"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={routeDraw}
                  opacity="0.78"
                />

                {stops.map((stop, index) => (
                  <StopNode
                    key={stop.name}
                    stop={stop}
                    active={index === 0 || index === stops.length - 1}
                  />
                ))}

                <motion.g style={{ x: busX, y: busY, opacity: busOpacity }}>
                  <circle r="18" fill="rgba(124,58,237,0.24)" />
                  <circle r="12" fill="#7C3AED" stroke="#EDE9FE" strokeWidth="2" />
                  <path
                    d="M -5 -5 H 5 C 7 -5 8 -3 8 -1 V 6 H 5 V 9 H 2 V 6 H -2 V 9 H -5 V 6 H -8 V -1 C -8 -3 -7 -5 -5 -5 Z"
                    fill="white"
                  />
                </motion.g>
              </svg>
            </motion.div>

            <motion.div
              className="absolute right-8 bottom-8 grid w-72 gap-3"
              style={{ opacity: infoOpacity, y: infoY }}
            >
              {[
                { icon: Timer, label: "ETA", value: "8 minutes" },
                { icon: Navigation, label: "Distance Remaining", value: "3.2 km" },
                { icon: Route, label: "Current Stop", value: "Koteshwor" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white shadow-2xl backdrop-blur-xl"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-4 w-4 text-violet-200" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold">{item.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              className="absolute left-8 bottom-8 rounded-2xl border border-emerald-300/20 bg-emerald-300/12 px-5 py-4 text-emerald-100 shadow-2xl backdrop-blur-xl"
              style={{ opacity: arrivedOpacity, scale: arrivedScale }}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-300 text-[#07111f]">
                  <Check className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Arrived Successfully</p>
                  <p className="text-xs text-emerald-100/70">Suryabinayak reached</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="lg:hidden">
          <div className="rounded-3xl border border-white/10 bg-[#080D22] p-5 text-white shadow-xl">
            <p className="text-sm font-semibold">Gongabu Bus Park to Suryabinayak</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full rounded-full bg-violet-500" style={{ scaleX: routeDraw }} />
            </div>
            <p className="mt-3 text-sm text-slate-300">
              Live tracking, ETA updates, and arrival confirmation are shown as the route progresses.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
