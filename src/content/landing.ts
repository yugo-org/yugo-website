import {
  Check,
  Download,
  Github,
  MapPin,
  Route as RouteIcon,
  ShieldCheck,
  Users,
  Wallet,
  WifiOff,
} from "lucide-react";

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how" },
  { label: "For Operators", href: "#operators" },
];

export const heroWords = ["Tap In.", "Tap Out.", "Move Smarter."];

export const featureStats = [
  { num: "20-30%", label: "Revenue leakage", sub: "common in cash systems" },
  { num: "No", label: "Unified planner", sub: "for multi-bus routes today" },
  { num: "Cash only", label: "Boarding delays", sub: "at every stop" },
];

export const howItWorksSteps = [
  {
    n: "01",
    title: "Tap In",
    body: "Hold your phone to the conductor device. A signed token is generated on the spot.",
  },
  {
    n: "02",
    title: "Fare Calculated",
    body: "Distance-based fare is deducted instantly from your Yugo wallet, even offline.",
  },
  {
    n: "03",
    title: "Tap Out",
    body: "Finish the trip, close the fare, and keep the full receipt in the app.",
  },
];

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
  {
    icon: Wallet,
    title: "Wallet Integration",
    body: "Top up once, ride anywhere, and keep a clean payment history in one place.",
  },
  {
    icon: WifiOff,
    title: "Reliable Offline Queueing",
    body: "Trips sync automatically when connectivity returns, keeping operations continuous.",
  },
  {
    icon: Users,
    title: "Fare Class Rules",
    body: "Support rider categories like students and seniors through controlled fare policies.",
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

export const trustBadges = [
  "ECDSA P-256",
  "TLS 1.3",
  "PostGIS Routing",
  "MQTT QoS-1",
  "JWT Auth",
  "Docker Deployed",
];

export const downloadActions = [
  { label: "Google Play - Download", href: "#", icon: Download, variant: "primary" as const },
  { label: "View on GitHub", href: "https://github.com/mesubash", icon: Github, variant: "secondary" as const },
];

export const footerColumns = [
  {
    heading: "Product",
    links: ["Features", "How It Works", "Journey Planner", "Download"],
  },
  {
    heading: "For Operators",
    links: ["Admin Dashboard", "GPS Tracking", "Fare Management"],
  },
];
