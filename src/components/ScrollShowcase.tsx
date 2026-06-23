import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  Route as RouteIcon,
  Nfc,
  WifiOff,
  Wallet,
  MapPin,
  Check,
  ShieldCheck,
  RefreshCw,
  ChevronLeft,
  Bus,
  Footprints,
} from "lucide-react";

/* ------------------------------------------------------------------ *
 * Palette — matches the landing page (light / blue / teal)
 * ------------------------------------------------------------------ */
const BG = "#F5F2FA";
const SCREEN = "#FFFFFF";
const PRIMARY = "#6D4AFF";
const SECONDARY = "#0F766E";
const AMBER = "#F59E0B";
const TRACK = "#D8CCE9";
const MUTED = "#5B556A";

/* ================================================================== *
 * Phone screen mock UIs — styled like the real Yugo app
 * ================================================================== */
function ScreenChrome({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 flex flex-col" style={{ background: SCREEN }}>
      {/* status bar */}
      <div className="flex items-center justify-between px-5 pt-6 pb-1 text-[10px] text-slate-500">
        <span className="font-semibold">9:41</span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-2 w-3 rounded-[1px] bg-slate-300" />
          <span className="inline-block h-2 w-2 rounded-full bg-slate-300" />
        </span>
      </div>
      {/* app bar */}
      <div className="flex items-center gap-2 px-4 pb-3">
        <ChevronLeft className="h-4 w-4 text-slate-400" />
        <span className="text-[13px] font-semibold text-slate-900">{title}</span>
      </div>
      <div className="relative flex-1 px-4 pb-5">{children}</div>
    </div>
  );
}

function ScreenRoute() {
  const legs = [
    { Icon: Bus, name: "Bus 12 · Lagankhel", eta: "4 min", tier: "LIVE", c: SECONDARY },
    { Icon: Footprints, name: "Walk · 200 m", eta: "3 min", tier: "STATIC", c: "#8a8aa0" },
    { Icon: Bus, name: "Bus 27 · Ratnapark", eta: "11 min", tier: "HISTORICAL", c: AMBER },
  ];
  return (
    <ScreenChrome title="Plan journey">
      <div className="mb-3 rounded-xl bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
        Kalanki <span className="text-slate-400">→</span> Ratnapark
      </div>
      <div className="flex flex-col gap-2.5">
        {legs.map((l) => (
          <div
            key={l.name}
            className="rounded-xl px-3 py-2.5"
            style={{
              background: "#FFFFFF",
              border: "1px solid #E2E8F0",
            }}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[11px] font-medium text-slate-900">
                <l.Icon className="h-3.5 w-3.5" style={{ color: PRIMARY }} />
                {l.name}
              </span>
              <span className="text-[11px] text-slate-500">{l.eta}</span>
            </div>
            <span
              className="mt-1.5 inline-block rounded-full px-2 py-0.5 text-[8px] font-bold tracking-wider"
              style={{ background: `${l.c}22`, color: l.c }}
            >
              {l.tier}
            </span>
          </div>
        ))}
      </div>
      <div
        className="mt-3 rounded-xl py-2.5 text-center text-[12px] font-semibold text-white"
        style={{ background: PRIMARY }}
      >
        Start journey
      </div>
    </ScreenChrome>
  );
}

function ScreenTap() {
  return (
    <ScreenChrome title="Tap to Ride">
      <div className="flex h-full flex-col items-center justify-center gap-6">
        <div className="relative flex items-center justify-center">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute rounded-full"
              style={{ width: 130, height: 130, border: `2px solid ${PRIMARY}` }}
              initial={{ scale: 0.45, opacity: 0.7 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
            />
          ))}
          <div
            className="relative flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-full text-white"
            style={{
              background: `radial-gradient(circle at 50% 35%, #9F8CFF 0%, ${PRIMARY} 60%, #5B35F2 100%)`,
              boxShadow: `0 12px 32px -16px ${PRIMARY}`,
            }}
          >
            <Nfc className="h-7 w-7" strokeWidth={1.6} />
            <span className="text-[10px] font-bold">Tap to Ride</span>
          </div>
        </div>
        <div
          className="flex items-center gap-2 rounded-full px-3 py-1.5"
          style={{ background: `${SECONDARY}18`, color: SECONDARY }}
        >
          <Check className="h-3.5 w-3.5" />
          <span className="text-[11px] font-semibold">Fare NPR 25 · Paid</span>
        </div>
      </div>
    </ScreenChrome>
  );
}

function ScreenOffline() {
  return (
    <ScreenChrome title="Conductor">
      <div
        className="flex items-center gap-2 rounded-xl px-3 py-2"
        style={{ background: `${AMBER}12`, border: `1px solid ${AMBER}44` }}
      >
        <WifiOff className="h-4 w-4" style={{ color: AMBER }} />
        <span className="text-[11px] font-semibold" style={{ color: AMBER }}>
          Offline mode active
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <ShieldCheck className="h-4 w-4" style={{ color: PRIMARY }} />
        <span className="text-[11px] text-slate-700">3 signed trips queued</span>
      </div>
      <div className="mt-2 flex flex-col gap-2">
        {["Trip · Kalanki", "Trip · Balkhu", "Trip · Pulchowk"].map((t, i) => (
          <div
            key={t}
            className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2"
          >
            <span className="text-[11px] text-slate-700">{t}</span>
            <RefreshCw
              className="h-3.5 w-3.5"
              style={{ color: PRIMARY, animation: `ss-spin 1.4s linear ${i * 0.2}s infinite` }}
            />
          </div>
        ))}
      </div>
      <p className="mt-3 text-[10px] text-slate-400">Syncs automatically on reconnect</p>
    </ScreenChrome>
  );
}

function ScreenWallet() {
  const tx = [
    { l: "Bus 12 fare", a: "-NPR 25" },
    { l: "Khalti top-up", a: "+NPR 500" },
    { l: "Bus 27 fare", a: "-NPR 18" },
  ];
  return (
    <ScreenChrome title="Wallet">
      <div
        className="rounded-2xl p-4"
        style={{ background: `linear-gradient(135deg, ${PRIMARY} 0%, #1D4ED8 100%)` }}
      >
        <p className="text-[10px] uppercase tracking-widest text-white/70">Wallet Balance</p>
        <p className="text-2xl font-extrabold text-white">NPR 450</p>
        <div className="mt-2 flex items-center gap-1.5">
          <Wallet className="h-3 w-3 text-white/80" />
          <span className="text-[10px] text-white/80">Khalti linked</span>
        </div>
      </div>
      <p className="mt-3 mb-1 text-[10px] uppercase tracking-widest text-slate-400">History</p>
      <div className="flex flex-col gap-2.5">
        {tx.map((t) => (
          <div key={t.l} className="flex items-center justify-between">
            <span className="text-[11px] text-slate-700">{t.l}</span>
            <span
              className="text-[11px] font-semibold"
              style={{ color: t.a.startsWith("+") ? SECONDARY : "#0f172a" }}
            >
              {t.a}
            </span>
          </div>
        ))}
      </div>
    </ScreenChrome>
  );
}

function ScreenGps() {
  return (
    <ScreenChrome title="Live tracking">
      <div
        className="relative h-[72%] overflow-hidden rounded-2xl"
        style={{ background: "#F4F0FF", border: "1px solid #DDD5EA" }}
      >
        <svg className="absolute inset-0 h-full w-full opacity-25">
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1="0"
              x2="100%"
              y1={`${i * 14}%`}
              y2={`${i * 14}%`}
              stroke="#B3A7CB"
              strokeWidth="0.5"
            />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line
              key={`v${i}`}
              y1="0"
              y2="100%"
              x1={`${i * 20}%`}
              x2={`${i * 20}%`}
              stroke="#B3A7CB"
              strokeWidth="0.5"
            />
          ))}
        </svg>
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            d="M10 82 Q 40 62 55 46 T 88 18"
            fill="none"
            stroke={PRIMARY}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute" style={{ left: "52%", top: "44%" }}>
          <span className="relative flex h-4 w-4">
            <span
              className="absolute inline-flex h-full w-full rounded-full"
              style={{
                background: PRIMARY,
                animation: "ss-ping 1.6s cubic-bezier(0,0,0.2,1) infinite",
              }}
            />
            <span
              className="relative inline-flex h-4 w-4 items-center justify-center rounded-full"
              style={{ background: PRIMARY }}
            >
              <Bus className="h-2.5 w-2.5 text-white" />
            </span>
          </span>
        </div>
      </div>
      <div
        className="mt-2 flex items-center justify-between rounded-xl px-3 py-2"
        style={{ background: "#F8FAFC" }}
      >
        <span className="text-[11px] font-medium text-slate-900">Bus 12 · 4 min away</span>
        <span className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full rounded-full"
              style={{
                background: SECONDARY,
                animation: "ss-ping 1.6s cubic-bezier(0,0,0.2,1) infinite",
              }}
            />
            <span
              className="relative inline-flex h-2 w-2 rounded-full"
              style={{ background: SECONDARY }}
            />
          </span>
          <span className="text-[9px] font-semibold" style={{ color: SECONDARY }}>
            LIVE
          </span>
        </span>
      </div>
    </ScreenChrome>
  );
}

/* ================================================================== *
 * Feature data
 * ================================================================== */
type Panel = {
  icon: typeof RouteIcon;
  kicker: string;
  headline: string;
  body: string;
  tag: string;
  tagYellow: boolean;
  liveTag?: boolean;
  Screen: () => React.ReactElement;
};

const PANELS: Panel[] = [
  {
    icon: RouteIcon,
    kicker: "Route planning",
    headline: "Know your buses before you leave.",
    body: "Map every route in Kathmandu Valley. Get multi-bus journeys with real-time ETAs across LIVE, HISTORICAL, and STATIC confidence tiers.",
    tag: "A* Routing Engine",
    tagYellow: true,
    Screen: ScreenRoute,
  },
  {
    icon: Nfc,
    kicker: "Tap in / Tap out",
    headline: "One tap. Fare done.",
    body: "Hold your phone to the conductor device. Cryptographically signed token generated instantly. Tap out at destination — fare calculated by distance.",
    tag: "NFC + QR Support",
    tagYellow: false,
    Screen: ScreenTap,
  },
  {
    icon: WifiOff,
    kicker: "Works offline",
    headline: "No signal? No problem.",
    body: "Signed tokens work without internet. Conductors verify fares fully offline. Trips queue locally and sync the moment you reconnect.",
    tag: "≥99% Sync Rate",
    tagYellow: false,
    Screen: ScreenOffline,
  },
  {
    icon: Wallet,
    kicker: "Khalti wallet",
    headline: "Top up once. Ride anywhere.",
    body: "Link Khalti, top up your balance, and every fare deducts automatically. Full trip and payment history always available.",
    tag: "Khalti Integration",
    tagYellow: true,
    Screen: ScreenWallet,
  },
  {
    icon: MapPin,
    kicker: "Live GPS tracking",
    headline: "See your bus. In real time.",
    body: "GPS trackers on every bus stream live positions. Watch your bus move on the map before you even leave home.",
    tag: "Live · Updated every 5s",
    tagYellow: false,
    liveTag: true,
    Screen: ScreenGps,
  },
];

/* ================================================================== *
 * Phone model — upright, dark frame with notch + orange glow
 * (the landing-page phone, rebuilt so its screen can swap)
 * ================================================================== */
function PhoneModel({ children, float }: { children: React.ReactNode; float?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      animate={float && !reduce ? { y: [0, -10, 0] } : undefined}
      transition={
        float && !reduce ? { duration: 3, repeat: Infinity, ease: "easeInOut" } : undefined
      }
      className="relative mx-auto"
      style={{
        width: 280,
        maxWidth: "80vw",
        aspectRatio: "9 / 19.5",
        borderRadius: 44,
        background: "linear-gradient(160deg, #FCFBFE 0%, #E7E1F2 100%)",
        padding: 12,
        boxShadow: `0 0 0 1px #DDD5EA, 0 24px 48px -32px rgba(31,22,51,0.24)`,
      }}
    >
      <div
        className="relative h-full w-full overflow-hidden"
        style={{ borderRadius: 33, background: SCREEN }}
      >
        {/* notch */}
        <div
          className="absolute left-1/2 top-0 z-20 h-5 w-28 -translate-x-1/2 rounded-b-2xl"
          style={{ background: "#E7E1F2" }}
        />
        {children}
      </div>
      {/* side buttons */}
      <span className="absolute -left-[2px] top-24 h-12 w-[3px] rounded-full bg-[#cfc6df]" />
      <span className="absolute -left-[2px] top-40 h-16 w-[3px] rounded-full bg-[#cfc6df]" />
      <span className="absolute -right-[2px] top-32 h-20 w-[3px] rounded-full bg-[#cfc6df]" />
    </motion.div>
  );
}

/* Crossfading screen stack for the desktop sticky phone */
function PhoneScreens({ active }: { active: number }) {
  const Screen = PANELS[active].Screen;
  return (
    <AnimatePresence>
      <motion.div
        key={active}
        className="absolute inset-0"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        <Screen />
      </motion.div>
    </AnimatePresence>
  );
}

/* ================================================================== *
 * Feature panel (left column)
 * ================================================================== */
function FeaturePanel({
  panel,
  index,
  active,
  onActive,
}: {
  panel: Panel;
  index: number;
  active: boolean;
  onActive: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const Screen = panel.Screen;
  const Icon = panel.icon;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && onActive(index)),
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [index, onActive]);

  return (
    <div ref={ref} className="flex min-h-[88vh] flex-col justify-center py-16 lg:min-h-screen">
      {/* phone above panel on mobile only */}
      <div className="mb-10 lg:hidden">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <PhoneModel float>
            <div className="absolute inset-0">
              <Screen />
            </div>
          </PhoneModel>
        </motion.div>
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: active ? 1 : 0.4 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl"
            style={{ background: "rgba(109,74,255,0.08)", border: "1px solid rgba(109,74,255,0.18)" }}
          >
            <Icon className="h-5 w-5" style={{ color: PRIMARY }} strokeWidth={1.7} />
          </div>
          <span
            className="text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: PRIMARY }}
          >
            {panel.kicker}
          </span>
        </div>

        <motion.h3
          initial={false}
          animate={{ x: active ? 0 : -20, opacity: active ? 1 : 0.55 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="mt-6 max-w-md text-3xl font-extrabold leading-tight text-slate-950 md:text-5xl"
          style={{ fontFamily: '"Syne", sans-serif' }}
        >
          {panel.headline}
        </motion.h3>

        <p className="mt-5 max-w-md text-base leading-relaxed md:text-lg" style={{ color: MUTED }}>
          {panel.body}
        </p>

        <div className="mt-7">
          {panel.tagYellow ? (
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold"
              style={{ background: "#EEE8F7", color: PRIMARY }}
            >
              {panel.tag}
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold text-slate-700"
              style={{ background: "#F4F0FF", border: "1px solid #DDD5EA" }}
            >
              {panel.liveTag && (
                <span className="relative flex h-2 w-2">
                  <span
                    className="absolute inline-flex h-full w-full rounded-full"
                    style={{
                        background: SECONDARY,
                        animation: "ss-ping 1.6s cubic-bezier(0,0,0.2,1) infinite",
                      }}
                    />
                    <span
                      className="relative inline-flex h-2 w-2 rounded-full"
                      style={{ background: SECONDARY }}
                    />
                </span>
              )}
              {panel.tag}
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}

/* ================================================================== *
 * Progress rail (left edge)
 * ================================================================== */
function ProgressRail({
  active,
  fill,
}: {
  active: number;
  fill: ReturnType<typeof useTransform<number, string>>;
}) {
  return (
    <div className="pointer-events-none absolute left-3 top-0 z-20 hidden h-full md:left-6 lg:block">
      <div className="sticky top-0 flex h-screen items-center">
        <div className="relative h-[68vh] w-[3px] rounded-full" style={{ background: TRACK }}>
          <motion.div
            className="absolute left-0 top-0 w-full origin-top rounded-full"
            style={{ height: fill, background: PRIMARY }}
          />
          {PANELS.map((_, i) => (
            <div
              key={i}
              className="absolute left-1/2 rounded-full"
              style={{
                top: `${(i + 0.5) * (100 / PANELS.length)}%`,
                width: 14,
                height: 14,
                transform: "translate(-50%, -50%)",
                background: i === active ? PRIMARY : "#FFFFFF",
                border: `2px solid ${i === active ? PRIMARY : "#B3A7CB"}`,
                boxShadow: i === active ? `0 0 0 4px rgba(109,74,255,0.12)` : "none",
                transition: "background .3s ease, border-color .3s ease, box-shadow .3s ease",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================================================================== *
 * Section
 * ================================================================== */
export default function ScrollShowcase() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // rail fill across the whole scroll area
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"],
  });
  const fillHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // phone "rises to the middle" as the section enters the viewport
  const { scrollYProgress: enterP } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 25%"],
  });
  const phoneY = useTransform(enterP, [0, 1], [110, 0]);
  const phoneScale = useTransform(enterP, [0, 1], [0.88, 1]);
  const phoneOpacity = useTransform(enterP, [0, 1], [0, 1]);

  return (
    <section ref={sectionRef} className="relative w-full border-b border-[#ddd5ea]" style={{ background: BG }}>
      <style>{`
        @keyframes ss-spin { to { transform: rotate(360deg); } }
        @keyframes ss-ping { 75%, 100% { transform: scale(2.2); opacity: 0; } }
      `}</style>

      {/* header */}
      <div className="relative px-6 pt-28 pb-2 text-center md:pt-36">
        <p
          className="text-xs font-semibold uppercase"
          style={{ color: PRIMARY, letterSpacing: "0.16em" }}
        >
          The App
        </p>
        <h2
          className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold text-slate-950 md:text-6xl"
          style={{ fontFamily: '"Syne", sans-serif', lineHeight: 1.05 }}
        >
          Everything you need. Right in your pocket.
        </h2>
        <p className="mt-5 text-lg" style={{ color: MUTED }}>
          Five features. One tap.
        </p>
      </div>

      {/* scroll area */}
      <div ref={scrollRef} className="relative">
        <ProgressRail active={active} fill={fillHeight} />

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-12 px-6 md:px-16 lg:grid-cols-2">
          {/* left: panels */}
          <div className="lg:pl-10">
            {PANELS.map((p, i) => (
              <FeaturePanel
                key={i}
                panel={p}
                index={i}
                active={active === i}
                onActive={setActive}
              />
            ))}
          </div>

          {/* right: sticky phone (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-0 flex h-screen items-center justify-center">
              <motion.div style={{ y: phoneY, scale: phoneScale, opacity: phoneOpacity }}>
                <PhoneModel float>
                  <PhoneScreens active={active} />
                </PhoneModel>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
