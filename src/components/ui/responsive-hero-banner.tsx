import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

interface ResponsiveHeroBannerProps {
  id?: string;
  backgroundImageUrl: string;
  badgeLabel?: string;
  badgeText?: string;
  title: string;
  titleLine2?: string;
  description?: string;
  primaryButtonText: string;
  primaryButtonHref: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  secondaryButtonIcon?: ReactNode;
}

// Hero banner from 21st.dev, adapted for use as an in-page section: it uses the
// site's theme tokens and fonts, and leaves out its own header, logo and
// partner logos (the site has its own navbar and no partners to show).
export default function ResponsiveHeroBanner({
  id,
  backgroundImageUrl,
  badgeLabel,
  badgeText,
  title,
  titleLine2,
  description,
  primaryButtonText,
  primaryButtonHref,
  secondaryButtonText,
  secondaryButtonHref,
  secondaryButtonIcon,
}: ResponsiveHeroBannerProps) {
  return (
    <section
      id={id}
      className="relative isolate grid min-h-[80svh] w-full place-items-center overflow-hidden"
    >
      <img
        src={backgroundImageUrl}
        alt=""
        loading="lazy"
        width={2400}
        height={1346}
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-background via-background/30 to-background"
      />

      <div className="mx-auto w-full max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          {badgeText && (
            <div className="mb-6 inline-flex max-w-full items-center gap-3 rounded-full bg-foreground/10 px-2.5 py-2 ring-1 ring-foreground/15 backdrop-blur-sm">
              {badgeLabel && (
                <span className="inline-flex shrink-0 items-center rounded-full bg-foreground/90 px-2 py-0.5 text-xs font-medium text-background">
                  {badgeLabel}
                </span>
              )}
              <span className="min-w-0 text-sm font-medium text-foreground/90">{badgeText}</span>
            </div>
          )}

          <h2 className="text-4xl leading-tight font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            {title}
            {titleLine2 && (
              <>
                <br className="hidden sm:block" />{" "}
                <span className="text-gradient">{titleLine2}</span>
              </>
            )}
          </h2>

          {description && (
            <p className="mx-auto mt-6 max-w-2xl text-base text-foreground/80 sm:text-lg">
              {description}
            </p>
          )}

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href={primaryButtonHref}
              className="group inline-flex items-center gap-2 rounded-full bg-foreground/10 px-5 py-3 text-sm font-medium text-foreground ring-1 ring-foreground/15 backdrop-blur-sm transition-colors hover:bg-foreground/15 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              {primaryButtonText}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            {secondaryButtonText && secondaryButtonHref && (
              <a
                href={secondaryButtonHref}
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-foreground/90 transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
              >
                {secondaryButtonText}
                {secondaryButtonIcon}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
