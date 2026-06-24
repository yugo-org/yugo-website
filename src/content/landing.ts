import { Download, Github, MapPin, Route as RouteIcon, ShieldCheck } from "lucide-react";

export const navLinks = [{ label: "How It Works", href: "/how-it-works" }];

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
    label: "Google Play - Download",
    href: "https://github.com/mesubash",
    icon: Download,
    variant: "primary" as const,
  },
  {
    label: "View on GitHub",
    href: "https://github.com/mesubash",
    icon: Github,
    variant: "secondary" as const,
  },
];

export const footerColumns = [
  {
    heading: "Product",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Download", href: downloadActions[0].href },
    ],
  },
  {
    heading: "For Operators",
    links: [{ label: "Dashboard", href: "/how-it-works#operators" }],
  },
];
