import { Download } from "lucide-react";
import { LandingHero, LandingSection } from "@/components/shared/landing-pattern";
import { landingBreadcrumb } from "@/components/shared/landing-breadcrumb";
import { SchedulerShell } from "@/components/shared/scheduler/scheduler-shell";
import { SCHEDULER_ID } from "@/components/shared/scheduler/scheduler-id";
import { gtmLinkIdFromHref } from "@/lib/gtm/link-id";
import { RUBRIC_PDF_PATH } from "@/lib/rubric/platforms";

const INSIDE: ReadonlyArray<{ title: string; text: string }> = [
  {
    title: "Score one contractor role",
    text: "Pick one 1099 contractor and score how the relationship works right now across five areas, from schedule and pay to tools and exclusivity.",
  },
  {
    title: "The exact copy-paste AI prompt",
    text: "Paste the prompt into ChatGPT, Claude, or Gemini with a short, anonymized summary of your contractor's work, and get a plain-English breakdown of any W-2 triggers.",
  },
  {
    title: "Questions for your CPA or attorney",
    text: "The prompt ends with three specific questions to ask your CPA or employment attorney before you make a final call.",
  },
];

/** The rubric landing page, shared by /rubric and every /rubric/[platform] page. */
export function RubricLanding({ path }: Readonly<{ path: string }>): React.JSX.Element {
  return (
    <>
      <LandingHero
        breadcrumb={landingBreadcrumb(path, "AI Classification Rubric")}
        eyebrow="Free 1-Page AI Classification Rubric"
        title="1099 or W-2?"
        summary={
          <p>
            Want to test one of your 1099 roles? Grab my free 1-Page AI Classification Rubric, or
            book a quick 15-minute diagnostic walkthrough to see how AI evaluates your setup.
          </p>
        }
      >
        <a
          href={RUBRIC_PDF_PATH}
          download
          id={gtmLinkIdFromHref(RUBRIC_PDF_PATH, "rubric-hero-download")}
          className="btn btn-primary"
        >
          Get the Free Rubric
        </a>
        <a
          href={`#${SCHEDULER_ID}`}
          id={gtmLinkIdFromHref(`#${SCHEDULER_ID}`, "rubric-hero-walkthrough")}
          className="btn border border-white text-white hover:bg-white hover:text-[#0B162A]"
        >
          Book a 15-Minute Walkthrough
        </a>
      </LandingHero>

      <LandingSection labelledBy="whats-inside-the-rubric">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <h2
              id="whats-inside-the-rubric"
              className="font-black font-(--font-sora) text-[6vw] leading-[0.95] text-white shadow-text sm:text-4xl md:text-5xl lg:text-[3.5rem]"
            >
              What&apos;s Inside the Rubric
            </h2>
            <ol className="mt-8 space-y-6">
              {INSIDE.map((item, index) => (
                <li key={item.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#C83803] font-black font-(--font-sora) text-xl text-white shadow-box"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-bold font-(--font-sora) text-xl text-white shadow-text">{item.title}</h3>
                    <p className="pt-1 text-base text-white shadow-text">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="pt-8">
              <a
                href={RUBRIC_PDF_PATH}
                download
                id={gtmLinkIdFromHref(RUBRIC_PDF_PATH, "rubric-section-download")}
                className="btn btn-primary inline-flex items-center gap-2"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download the Rubric (PDF)
              </a>
            </div>
            <p className="pt-6 text-sm text-white/80">
              Educational tool only; verify final decisions with your CPA or attorney.
            </p>
          </div>

          <div className="lg:col-span-6">
            <a
              href={RUBRIC_PDF_PATH}
              target="_blank"
              rel="noopener"
              id={gtmLinkIdFromHref(RUBRIC_PDF_PATH, "rubric-preview")}
              className="block"
              aria-label="Open the 1-Page AI Classification Rubric PDF"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/ai-classification-rubric-preview.png"
                alt="Preview of the 1-Page AI Classification Rubric, with the scoring table and the copy-paste AI prompt"
                width={935}
                height={1210}
                loading="lazy"
                className="mx-auto w-full max-w-[520px] rounded-sm shadow-box"
              />
            </a>
          </div>
        </div>
      </LandingSection>

      <SchedulerShell />
    </>
  );
}
