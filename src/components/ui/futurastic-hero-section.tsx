import { ClientOnly } from "@tanstack/react-router";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { lazy, Suspense, useEffect, type ReactNode } from "react";

const AuroraStars = lazy(() => import("./aurora-stars"));

type AuroraHeroProps = {
  id?: string;
  badge?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  primaryAction: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
  extraAction?: ReactNode;
  footer?: ReactNode;
};

// Aurora hero from 21st.dev, adapted to take its content as props and to cycle
// through the brand tokens (purple -> blue -> cyan) instead of fixed colors.
export function AuroraHero({
  id,
  badge,
  title,
  subtitle,
  description,
  primaryAction,
  secondaryAction,
  extraAction,
  footer,
}: AuroraHeroProps) {
  const reduceMotion = useReducedMotion();
  const phase = useMotionValue(0);

  useEffect(() => {
    if (reduceMotion) return;
    const controls = animate(phase, [0, 100, 200], {
      ease: "easeInOut",
      duration: 10,
      repeat: Infinity,
      repeatType: "mirror",
    });
    return () => controls.stop();
  }, [phase, reduceMotion]);

  const color = useTransform(phase, (p) =>
    p <= 100
      ? `color-mix(in oklab, var(--brand-blue) ${p}%, var(--brand-purple))`
      : `color-mix(in oklab, var(--brand-cyan) ${p - 100}%, var(--brand-blue))`,
  );

  const backgroundImage = useMotionTemplate`radial-gradient(125% 125% at 50% 0%, var(--background) 50%, ${color})`;
  const border = useMotionTemplate`1px solid ${color}`;
  const boxShadow = useMotionTemplate`0px 4px 24px ${color}`;

  return (
    <motion.section
      id={id}
      style={{ backgroundImage }}
      className="relative isolate grid min-h-svh place-content-center overflow-hidden bg-background px-5 pt-32 pb-24 text-foreground sm:px-8"
    >
      <div className="relative z-10 flex flex-col items-center text-center">
        {badge && (
          <span className="glass mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-muted-foreground">
            {badge}
          </span>
        )}
        <h1
          className="max-w-4xl animate-fade-up text-4xl leading-tight font-bold sm:text-6xl sm:leading-[1.05] xl:text-7xl"
          style={{ animationDelay: "120ms" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="mt-5 animate-fade-up font-display text-xl font-medium text-foreground/90 sm:text-2xl"
            style={{ animationDelay: "220ms" }}
          >
            {subtitle}
          </p>
        )}
        {description && (
          <p
            className="mt-5 max-w-xl animate-fade-up text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "320ms" }}
          >
            {description}
          </p>
        )}
        <div
          className="mt-9 flex w-full animate-fade-up flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center"
          style={{ animationDelay: "420ms" }}
        >
          <motion.a
            href={primaryAction.href}
            style={{ border, boxShadow }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-background/10 px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-background/50 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            {primaryAction.label}
            <ArrowRight className="size-4 transition-transform group-hover:-rotate-45 group-active:-rotate-12" />
          </motion.a>
          {secondaryAction && (
            <a
              href={secondaryAction.href}
              className="glass inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-blue/60 active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              {secondaryAction.label}
            </a>
          )}
          {extraAction}
        </div>
        {footer && (
          <div className="mt-10 animate-fade-up" style={{ animationDelay: "520ms" }}>
            {footer}
          </div>
        )}
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <AuroraStars still={reduceMotion === true} />
          </Suspense>
        </ClientOnly>
      </div>
    </motion.section>
  );
}
