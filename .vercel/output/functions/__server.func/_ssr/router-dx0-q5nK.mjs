import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { U as UserPlus, G as Github, D as Download, S as ShieldCheck, M as MapPin, R as Route$3 } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
const appCss = "/assets/styles-BWoS9yiC.css";
const SITE_NAME = "Yugo";
const SITE_URL = "https://yugoo.online";
const SITE_TITLE = `${SITE_NAME} - Smart Fare. Smarter Journeys.`;
const SITE_DESCRIPTION = "Kathmandu Valley's smart transit platform. Tap in, tap out, move smarter with phone-based fare collection, live GPS tracking, and multi-bus journey planning.";
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    console.error("Error boundary caught:", error);
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$2 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#f7f4fb" },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "author", content: "Yugo · NCIT" },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: "Yugo" },
      { property: "og:locale", content: "en_US" },
      { property: "og:image", content: `${SITE_URL}/android-chrome-512x512.png` },
      { property: "og:image:width", content: "512" },
      { property: "og:image:height", content: "512" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
      { name: "twitter:image", content: `${SITE_URL}/android-chrome-512x512.png` },
      { name: "robots", content: "index, follow" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
      }
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "Yugo",
              url: SITE_URL,
              logo: `${SITE_URL}/android-chrome-512x512.png`,
              description: SITE_DESCRIPTION,
              areaServed: "Kathmandu Valley, Nepal"
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: SITE_TITLE,
              url: SITE_URL,
              publisher: { "@id": `${SITE_URL}/#organization` }
            }
          ]
        })
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", suppressHydrationWarning: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { suppressHydrationWarning: true, children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$2.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) });
}
const DASHBOARD_URL = "https://web.yugoo.online";
const navLinks = [{ label: "How It Works", href: "/how-it-works" }];
const faqItems = [
  {
    question: "How do I pay for a ride?",
    answer: "Tap your Yugo card or scan the QR code in the app when you board. The fare comes out of your wallet, which you can top up with Khalti."
  },
  {
    question: "What happens when there is no internet?",
    answer: "Taps keep working. The app carries signed fare tokens that the conductor's reader verifies offline, and everything syncs once the bus is back online."
  },
  {
    question: "How are fares calculated?",
    answer: "Flat-fare routes charge the full fare at tap-in. Distance-based routes place a small hold when you board and charge the exact fare when you tap out."
  },
  {
    question: "Are there discounted fares?",
    answer: "Yes. Student, elderly, and disabled fare categories are built into the system and apply automatically to verified accounts."
  },
  {
    question: "Which buses can I ride?",
    answer: "Buses on registered Yugo routes across the Kathmandu valley. Routes are fixed, buses run continuously, and you can board or alight at any stop."
  },
  {
    question: "I run a bus company. How do I join?",
    answer: "Fleet, route, fare, and revenue management all live in the operator dashboard. Sign in or reach out through the dashboard's contact page."
  }
];
const heroWords = ["Tap In.", "Tap Out.", "Move Smarter."];
const featureItems = [
  {
    icon: ShieldCheck,
    title: "Offline-First Security",
    body: "Signed fare tokens keep boarding reliable without depending on network quality."
  },
  {
    icon: MapPin,
    title: "Live Bus Tracking",
    body: "Track fleet positions in real time instead of relying on static route assumptions."
  },
  {
    icon: Route$3,
    title: "Multi-Bus Journey Planner",
    body: "Plan complete trips across multiple buses with route-aware leg transitions."
  }
];
const journeyPoints = [
  "Graph-based route search across the valley network",
  "Confidence labels for live, historical, and static arrival estimates",
  "Combined fare visibility before starting the trip",
  "Walking transfers included between bus legs"
];
const operatorBullets = [
  "Real-time fleet GPS positions",
  "Route and stop management",
  "Fare rate configuration",
  "Trip audit logs and revenue reports",
  "Field trial evaluation metrics"
];
const downloadActions = [
  {
    label: "Get Started",
    href: DASHBOARD_URL,
    icon: UserPlus,
    variant: "primary"
  },
  {
    label: "View on GitHub",
    href: "https://github.com/mesubash",
    icon: Github,
    variant: "secondary"
  }
];
const footerCtas = [
  {
    label: "Download for Android",
    href: "https://github.com/mesubash",
    icon: Download,
    variant: "primary"
  },
  downloadActions[1]
];
const footerColumns = [
  {
    heading: "Product",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Get Started", href: downloadActions[0].href }
    ]
  },
  {
    heading: "For Operators",
    links: [
      { label: "Dashboard", href: DASHBOARD_URL },
      { label: "Support", href: `${DASHBOARD_URL}/support` },
      { label: "Contact", href: `${DASHBOARD_URL}/contact` }
    ]
  }
];
const $$splitComponentImporter$1 = () => import("./how-it-works-CWO_hywp.mjs");
const PAGE_TITLE = `How It Works | ${SITE_TITLE}`;
const PAGE_DESCRIPTION = "Detailed overview of the Yugo rider flow, journey planning, live tracking, and operator workflow.";
const Route$1 = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [{
      title: PAGE_TITLE
    }, {
      name: "description",
      content: PAGE_DESCRIPTION
    }, {
      property: "og:title",
      content: PAGE_TITLE
    }, {
      property: "og:description",
      content: PAGE_DESCRIPTION
    }, {
      property: "og:url",
      content: `${SITE_URL}/how-it-works`
    }],
    links: [{
      rel: "canonical",
      href: `${SITE_URL}/how-it-works`
    }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer
          }
        }))
      })
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-DNvQR46m.mjs");
const Route = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: SITE_TITLE
    }, {
      name: "description",
      content: SITE_DESCRIPTION
    }, {
      property: "og:title",
      content: SITE_TITLE
    }, {
      property: "og:description",
      content: SITE_DESCRIPTION
    }, {
      property: "og:url",
      content: `${SITE_URL}/`
    }],
    links: [{
      rel: "canonical",
      href: `${SITE_URL}/`
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const HowItWorksRoute = Route$1.update({
  id: "/how-it-works",
  path: "/how-it-works",
  getParentRoute: () => Route$2
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$2
});
const rootRouteChildren = {
  IndexRoute,
  HowItWorksRoute
};
const routeTree = Route$2._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  DASHBOARD_URL as D,
  footerColumns as a,
  faqItems as b,
  featureItems as c,
  downloadActions as d,
  footerCtas as f,
  heroWords as h,
  journeyPoints as j,
  navLinks as n,
  operatorBullets as o,
  router as r
};
