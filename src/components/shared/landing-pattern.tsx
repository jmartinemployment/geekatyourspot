import type { ReactNode } from "react";

type LandingHeroProps = Readonly<{
  /**
   * The server-rendered breadcrumb row, from `landingBreadcrumb()` in landing-breadcrumb.tsx.
   * It is passed in, not imported, so client components can render this hero without pulling
   * the breadcrumb's file-system check into the browser bundle.
   */
  breadcrumb?: ReactNode;
  eyebrow?: string;
  title: string;
  summary: ReactNode;
  children?: ReactNode;
}>;

/**
 * The site pattern for every landing page (Jeff, 2026-12-18): the hero sits on navy #0B162A and
 * carries the page's one H1, in the same type as the shared hero on the content pages.
 */
export function LandingHero({
  breadcrumb,
  eyebrow,
  title,
  summary,
  children,
}: LandingHeroProps): React.JSX.Element {
  return (
    <header className="w-full bg-[#0B162A]">
      <div className="container">
        <div className="grid min-h-[calc(100svh-4rem)] grid-cols-1 grid-rows-[auto_1fr] place-items-center lg:grid-cols-12">
          {breadcrumb}
          <div className="col-span-full w-full py-16 lg:col-span-9">
            {eyebrow && (
              <p className="mb-4 inline-block rounded-sm border border-[#C83803] px-3 py-1 text-sm font-bold text-white shadow-text">
                {eyebrow}
              </p>
            )}
            <h1 className="font-black font-(--font-sora) text-[9vw] leading-[0.95] text-white shadow-text sm:text-6xl md:text-7xl lg:text-[4.0rem]">
              {title}
            </h1>
            <div className="max-w-3xl pt-3 text-xl text-white shadow-text lg:text-2xl">{summary}</div>
            {children && <div className="flex flex-wrap gap-3 pt-6">{children}</div>}
          </div>
        </div>
      </div>
    </header>
  );
}

type LandingSectionProps = Readonly<{
  id?: string;
  labelledBy?: string;
  ground?: "blue" | "navy";
  children: ReactNode;
}>;

/**
 * A content section in the site pattern. The first content section after the hero uses the
 * brand blue #023059; later sections may return to navy #0B162A.
 */
export function LandingSection({
  id,
  labelledBy,
  ground = "blue",
  children,
}: LandingSectionProps): React.JSX.Element {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`w-full scroll-mt-4 text-white ${ground === "blue" ? "bg-[#023059]" : "bg-[#0B162A]"}`}
    >
      <div className="container py-14 lg:py-20">{children}</div>
    </section>
  );
}
