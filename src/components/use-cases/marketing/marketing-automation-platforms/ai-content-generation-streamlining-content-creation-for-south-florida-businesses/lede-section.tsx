import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHourglassHalf,
  faBolt,
  faArrowTrendUp,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";

export default function LedeSection() {
  const points = [
    { icon: faHourglassHalf, color: "text-[#C83803]", label: "Manual Content Bottleneck" },
    { icon: faBolt, color: "text-white", label: "On-Brand Content in Seconds" },
    { icon: faArrowTrendUp, color: "text-[#BF5934]", label: "Consistent Local Lead Flow" },
    { icon: faRocket, color: "text-[#C83803]", label: "Agency Output, Lean Team" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Picture a Tuesday morning in a small South Florida office. The phone rings with new client requests,
        invoices need attention, and payroll is due by end of day. But the real stress point sits on the
        screen: a blinking cursor on a blank Google Business Profile, an empty LinkedIn page, and an untouched
        blog draft that’s been on the “to-do” list for three months. Every plan to publish a social update or
        email campaign gets pushed aside for urgent client work. The business owner knows the stakes, a
        competitor with a bigger budget is ranking first in local search, and the inbox is quieter than last
        quarter. It’s not for lack of ideas. It’s the bottleneck of writing and publishing content with no
        creative team, no copywriter, and no time to spare.</p>
      <p className="text-base text-white shadow-text pt-3">
        AI Content Generation changes that equation. Instead of wasting hours on a single caption or
        shelling out thousands each month for an agency retainer, small businesses can now generate on-brand,
        localized&nbsp;<Link id={`use-cases-marketing-ai-content-generation-lede-seo-blog-and-article-generation${idSuffix}`} href="/use-cases/marketing/ai-seo-tools" className="text-[#C83803] hover:underline">SEO articles</Link>, social posts, and email campaigns in under a minute, without leaving their
        existing workflows. This isn’t generic, one-size-fits-all automation. It’s a system that drafts,
        adapts, and schedules content tailored to your niche, your service areas, and your real customers, so
        your brand never goes silent online. No more blank-page paralysis. No more missing the window for a
        local event or waiting weeks for an outsourced copywriter to deliver.</p>
      <p className="text-base text-white shadow-text pt-3">
        What this settles for you: your lean team can look and operate like a full-scale agency, publishing
        consistent, high-quality marketing assets that drive local leads, without breaking the bank or burning
        out. You stay focused on what brings in revenue, while your digital presence keeps working behind the
        scenes. For South Florida small businesses, this is how you finally break the cycle of abandoned
        content calendars, overpriced agency contracts, and missed growth opportunities, without hiring
        another employee or sacrificing service to your paying clients.</p>
      <p className="text-base text-white shadow-text pt-3">For a shorter overview, read <Link id={`use-cases-marketing-ai-content-generation-lede-blog${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/intelligent-content-generation-for-miami-how-to-save-time-and-scale-without-extra-hires" className="text-[#C83803] hover:underline">Content Generation Without New Hires</Link> on our blog.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="why-small-businesses-are-losing-time-and-leads-to-manual-content-creation" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Why Small Businesses Are Losing Time and Leads to Manual Content Creation
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center min-h-screen">
              <ul className="flex flex-col items-center gap-8 text-center">
                {points.map((point) => (
                  <li key={point.label} className="flex flex-col items-center">
                    <FontAwesomeIcon
                      icon={point.icon}
                      className={point.color}
                      style={{ width: "5.5rem", height: "5.5rem" }}
                    />
                    <p className="pt-3 text-lg font-bold uppercase tracking-wide text-white shadow-text">
                      {point.label}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-7">
              <h2 id="why-small-businesses-are-losing-time-and-leads-to-manual-content-creation-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Why Small Businesses Are Losing Time and Leads to Manual Content Creation
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
