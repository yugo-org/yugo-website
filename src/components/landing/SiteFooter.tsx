import { RippleButton } from "../ui/ripple-button";
import { downloadActions, footerColumns } from "@/content/landing";
import phoneScreenAndroid from "@/assets/phone-screen-android.webp";
import phoneScreen from "@/assets/phone-screen.webp";
import { BrandLogo } from "./BrandLogo";

export function SiteFooter() {
  return (
    <footer className="bg-[#f2ede6] px-6 pt-18 pb-10 text-slate-600 md:px-12">
      <div className="container-x border-b border-border pb-16">
        <div className="grid items-center gap-10 text-center lg:grid-cols-[1fr_auto] lg:text-left">
          <div>
            <h2 className="font-display text-4xl font-bold text-slate-950 md:text-6xl">
              Your city. Your ride.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 lg:mx-0">
              Available for Android. Built for Kathmandu Valley&apos;s pilot transit workflow with a
              cleaner rider and operator experience.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
              {downloadActions.map((action) =>
                action.variant === "primary" ? (
                  <RippleButton
                    key={action.label}
                    rippleColor="rgba(255,255,255,0.35)"
                    className="min-w-70 bg-primary px-7 py-4 text-base text-white shadow-[0_18px_38px_-22px_rgba(91,33,182,0.74)] hover:-translate-y-0.5 hover:bg-[#4c1d95] hover:shadow-[0_22px_44px_-20px_rgba(91,33,182,0.88)]"
                    onClick={() => {
                      window.location.href = action.href;
                    }}
                  >
                    <action.icon className="h-4 w-4" />
                    {action.label}
                  </RippleButton>
                ) : (
                  <a key={action.label} href={action.href} className="btn-secondary">
                    <action.icon className="h-4 w-4" />
                    {action.label}
                  </a>
                ),
              )}
            </div>
          </div>

          <div className="hidden justify-self-end lg:block">
            <div className="relative h-95 w-105 xl:h-112 xl:w-125">
              <img
                src={phoneScreenAndroid}
                alt="Yugo Android home screen"
                width={540}
                height={1100}
                loading="lazy"
                className="absolute bottom-2 left-[18%] w-[42%] rotate-[-13deg] opacity-72 drop-shadow-[0_22px_44px_rgba(15,15,15,0.14)]"
              />
              <img
                src={phoneScreen}
                alt="Yugo iOS home screen"
                width={540}
                height={1100}
                loading="lazy"
                className="absolute bottom-0 right-[12%] z-10 w-[55%] rotate-[4deg] drop-shadow-[0_30px_64px_rgba(15,15,15,0.2)]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container-x mt-12 grid gap-10 md:grid-cols-4">
        <div>
          <BrandLogo className="h-9 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">
            Smart fare collection and journey planning for Kathmandu Valley public transport.
          </p>
        </div>
        {footerColumns.map((column) => (
          <div key={column.heading}>
            <div className="mb-4 text-sm font-semibold text-slate-900">{column.heading}</div>
            <ul className="space-y-2.5 text-sm">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="relative inline-flex text-slate-500 transition-colors hover:text-slate-950 focus-visible:text-slate-950 focus-visible:outline-none after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-primary after:opacity-0 after:transition-all after:duration-200 hover:after:scale-x-100 hover:after:opacity-70 focus-visible:after:scale-x-100 focus-visible:after:opacity-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-x mt-14 flex flex-col justify-between gap-3 border-t border-[#ddd5ea] pt-8 text-xs text-slate-500 sm:flex-row">
        <p>© 2025 Yugo · Kathmandu, Nepal</p>
        <div className="container-social ">
          <a href="https://yugoo.online" className="underline hover:text-primary">
            yugoo.online
          </a>
        </div>
      </div>
    </footer>
  );
}
