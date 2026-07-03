import { useEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import liveTrackingPhone from "@/assets/phone-live-tracking.webp";
import qrNfcPhone from "@/assets/qr-nfc-screen.webp";
import phonePlanner from "@/assets/route-planner.webp";

gsap.registerPlugin(ScrollTrigger);

export function HowItWorksHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const left = leftRef.current;
    const center = centerRef.current;
    const right = rightRef.current;
    if (!section || !left || !center || !right) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Distance from a side phone's center to the center phone's center,
      // computed at refresh time so it survives resizes.
      const deltaX = (from: HTMLElement) => {
        const a = from.getBoundingClientRect();
        const b = center.getBoundingClientRect();
        return b.left + b.width / 2 - (a.left + a.width / 2);
      };
      const deltaY = (from: HTMLElement) => {
        const a = from.getBoundingClientRect();
        const b = center.getBoundingClientRect();
        return b.top + b.height * 0.08 - a.top;
      };

      gsap.set([left, center, right], { willChange: "transform", force3D: true });
      gsap.set(left, { rotation: -18, transformOrigin: "50% 55%" });
      gsap.set(right, { rotation: 18, transformOrigin: "50% 55%" });

      const tl = gsap.timeline({
        defaults: { ease: "power1.inOut" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom 55%",
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        left,
        {
          x: () => deltaX(left),
          y: () => deltaY(left),
          rotation: 0,
          scale: 0.86,
          opacity: 0.55,
        },
        0,
      )
        .to(
          right,
          {
            x: () => deltaX(right),
            y: () => deltaY(right),
            rotation: 0,
            scale: 0.86,
            opacity: 0.55,
          },
          0,
        )
        .to(
          center,
          {
            scale: 1.04,
            filter: "drop-shadow(0 42px 64px rgba(15,15,15,0.24))",
          },
          0,
        )
        .to([left, right], { opacity: 0, duration: 0.25 }, 0.75);

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden border-b border-border bg-background pt-32 pb-10 md:pt-40 md:pb-14"
    >
      <div className="container-x px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mt-4 font-display text-4xl font-bold text-slate-950 md:text-6xl">
            The rider flow, operator view, and core product details in one place.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            This page gathers the detailed product story so the landing page can stay focused while
            the actual system flow remains fully explained.
          </p>
        </div>

        <div className="mt-12 flex justify-center">
          <div ref={stackRef} className="relative h-100 w-full max-w-190 sm:h-125 lg:h-140">
            <div className="absolute inset-x-0 bottom-[10%] h-28 bg-[radial-gradient(ellipse_at_center,rgba(91,33,182,0.14),transparent_72%)]" />

            <div className="absolute inset-x-0 top-[6%] bottom-0">
              <div
                ref={leftRef}
                className="absolute left-[2%] top-[27%] w-[38%] sm:left-[7%] sm:w-[36%] md:left-[12%] md:top-[20%] md:w-[35%]"
              >
                <img
                  src={qrNfcPhone}
                  alt="Yugo tap to ride screen"
                  width={480}
                  height={960}
                  className="w-full drop-shadow-[0_18px_30px_rgba(15,15,15,0.11)] md:drop-shadow-[0_22px_34px_rgba(15,15,15,0.12)]"
                />
              </div>

              <div
                ref={centerRef}
                className="absolute left-[21%] top-[6%] z-10 w-[58%] sm:left-[23%] sm:top-[3%] sm:w-[54%] md:left-[24.5%] md:top-[1%] md:w-[51%]"
              >
                <img
                  src={phonePlanner}
                  alt="Yugo route planner screen"
                  width={580}
                  height={1130}
                  className="w-full drop-shadow-[0_24px_38px_rgba(15,15,15,0.15)] md:drop-shadow-[0_28px_42px_rgba(15,15,15,0.16)]"
                />
              </div>

              <div
                ref={rightRef}
                className="absolute right-[2%] top-[27%] w-[38%] sm:right-[7%] sm:w-[36%] md:right-[12%] md:top-[20%] md:w-[35%]"
              >
                <img
                  src={liveTrackingPhone}
                  alt="Yugo live tracking screen"
                  width={480}
                  height={960}
                  className="w-full drop-shadow-[0_18px_30px_rgba(15,15,15,0.11)] md:drop-shadow-[0_22px_34px_rgba(15,15,15,0.12)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
