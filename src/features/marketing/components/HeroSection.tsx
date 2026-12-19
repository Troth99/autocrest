import { Trans } from "@lingui/react/macro";
import { initLingui } from "@/shared/lib/i18n/server";
import Link from "next/link";
import VehicleTypes from "@/shared/components/VehicleTypes/VehicleTypes";

export default async function HeroSection() {
  await initLingui();
  return (
    <section className="marketing-hero" aria-labelledby="hero-title">
      {(["left", "right"] as const).map((side) => (
        <svg
          key={side}
          className={`marketing-hero-road marketing-hero-road-${side}`}
          viewBox="0 0 360 460"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M300 -15C175 15 100 24 112 53C126 84 269 109 278 163C291 235 164 289 -60 373" />
          <path d="M326 -15C218 16 154 28 162 53C174 79 296 111 314 162C340 239 222 317 -18 453" />
          <path
            d="M313 -15C197 16 127 26 137 53C150 82 283 110 296 163C316 237 193 303 -39 413"
            strokeDasharray="14 17"
          />
        </svg>
      ))}
      <div className="relative mx-auto w-full max-w-[112rem]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-accent-text">
            <Trans>YOUR PERSONAL VEHICLE SPACE</Trans>
          </p>
          <h1 id="hero-title" className="marketing-hero-title mt-3">
            <Trans>
              Every journey.
              <br />
              <span className="text-accent-text">One garage.</span>
            </Trans>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-6 text-text-secondary">
            <Trans>
              Keep your vehicle details, service history and next steps
              together.
            </Trans>
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/garrage"
              className="button-primary button-base px-6 py-3 text-sm shadow-none"
            >
              <Trans>Start your garage</Trans>
            </Link>
            <a
              href="#how-it-works"
              className="button-secondary button-base px-6 py-3 text-sm"
            >
              <Trans>See how it works</Trans>
            </a>
          </div>
        </div>
        <div className="mt-8">
          <VehicleTypes />
        </div>
      </div>
    </section>
  );
}
