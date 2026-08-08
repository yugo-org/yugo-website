import { Download, Github, MapPin, Route as RouteIcon, ShieldCheck, UserPlus } from "lucide-react";

export const DASHBOARD_URL = "https://web.yugoo.online";

export const navLinks = [{ label: "How It Works", href: "/how-it-works" }];

export const faqItems = [
  {
    question: "How do I pay for a ride?",
    answer:
      "Tap your Yugo card or scan the QR code in the app when you board. The fare comes out of your wallet, which you can top up with Khalti.",
  },
  {
    question: "What happens when there is no internet?",
    answer:
      "Taps keep working. The app carries signed fare tokens that the conductor's reader verifies offline, and everything syncs once the bus is back online.",
  },
  {
    question: "How are fares calculated?",
    answer:
      "Flat-fare routes charge the full fare at tap-in. Distance-based routes place a small hold when you board and charge the exact fare when you tap out.",
  },
  {
    question: "Are there discounted fares?",
    answer:
      "Yes. Student, elderly, and disabled fare categories are built into the system and apply automatically to verified accounts.",
  },
  {
    question: "Which buses can I ride?",
    answer:
      "Buses on registered Yugo routes across the Kathmandu valley. Routes are fixed, buses run continuously, and you can board or alight at any stop.",
  },
  {
    question: "I run a bus company. How do I join?",
    answer:
      "Fleet, route, fare, and revenue management all live in the operator dashboard. Sign in or reach out through the dashboard's contact page.",
  },
];

export const heroWords = ["Tap In.", "Tap Out.", "Move Smarter."];

export const featureItems = [
  {
    icon: ShieldCheck,
    title: "Offline-First Security",
    body: "Signed fare tokens keep boarding reliable without depending on network quality.",
  },
  {
    icon: MapPin,
    title: "Live Bus Tracking",
    body: "Track fleet positions in real time instead of relying on static route assumptions.",
  },
  {
    icon: RouteIcon,
    title: "Multi-Bus Journey Planner",
    body: "Plan complete trips across multiple buses with route-aware leg transitions.",
  },
];

export const journeyPoints = [
  "Graph-based route search across the valley network",
  "Confidence labels for live, historical, and static arrival estimates",
  "Combined fare visibility before starting the trip",
  "Walking transfers included between bus legs",
];

export const operatorBullets = [
  "Real-time fleet GPS positions",
  "Route and stop management",
  "Fare rate configuration",
  "Trip audit logs and revenue reports",
  "Field trial evaluation metrics",
];

export const downloadActions = [
  {
    label: "Get Started",
    href: DASHBOARD_URL,
    icon: UserPlus,
    variant: "primary" as const,
  },
  {
    label: "View on GitHub",
    href: "https://github.com/mesubash",
    icon: Github,
    variant: "secondary" as const,
  },
];

// Footer CTA band: app download is the star here, GitHub for credibility.
// TODO: replace href with the real Play Store / APK release link when live.
export const footerCtas = [
  {
    label: "Download for Android",
    href: "https://github.com/mesubash",
    icon: Download,
    variant: "primary" as const,
  },
  downloadActions[1],
];

export const footerColumns = [
  {
    heading: "Product",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Get Started", href: downloadActions[0].href },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
  {
    heading: "For Operators",
    links: [
      { label: "Dashboard", href: DASHBOARD_URL },
      { label: "Support", href: "mailto:support@yugoo.online" },
    ],
  },
];
