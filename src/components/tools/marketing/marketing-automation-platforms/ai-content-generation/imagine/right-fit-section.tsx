import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCheck, faHandshake, faWrench, faTriangleExclamation, faRocket } from "@fortawesome/free-solid-svg-icons";
export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Ideal for Small Teams" },
    { icon: faHandshake, color: "text-white", label: "Guided Local Setup" },
    { icon: faWrench, color: "text-[#C83803]", label: "Low Maintenance Overhead" },
    { icon: faTriangleExclamation, color: "text-white", label: "When Alternatives Fit Better" },
    { icon: faRocket, color: "text-[#C83803]", label: "Ready to Scale Content" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Imagine is built for small businesses, agencies, and teams that need to produce professional-grade
        content across multiple formats, without hiring a full creative staff or spending weeks on production.
        If you run a shop, restaurant, service business, or local franchise in Miami-Dade, Broward, or West
        Palm Beach, and you want to turn your own product photos and offers into a steady stream of on-brand
        visuals, videos, and campaigns, Imagine is a practical fit. The platform is especially strong when you
        need to coordinate assets for several channels at once, maintain brand consistency, and avoid the
        chaos of juggling five different tools.</p>
      <p className="text-base text-white shadow-text pt-3">
        Imagine is not the right choice for everyone. If your needs are limited to writing blog posts or
        generating short text updates, and you have no plans to expand into video, imagery, or multi-channel
        campaigns, a dedicated AI copywriter or scheduling tool may be simpler and cheaper. Likewise, if your
        business already has a large in-house design team and a deep investment in custom creative workflows,
        the value of Imagine’s automation may be less pronounced. The platform is optimized for teams that
        want to standardize and scale content production, not for one-off creative projects or highly bespoke
        campaigns that require manual art direction at every step.</p>
      <p className="text-base text-white shadow-text pt-3">
        For a small business owner who is tired of the blank page, Imagine replaces scattered efforts with a
        system. You load your brand kit once; every asset generated after that respects your logo, colors, and
        style rules. If you have struggled with inconsistent social feeds, mismatched graphics, or last-minute
        campaign scrambles, the workflow-driven approach will feel like a relief. The platform’s governance
        features, approval chains, role-based access, and real-time collaboration, mean you can involve staff,
        partners, or outside consultants without losing control or risking off-brand posts. For teams that
        need to move fast and stay coordinated, this is a major advantage.</p>
      <p className="text-base text-white shadow-text pt-3">
        There are also clear signals when Imagine is not the best fit. If your content is highly specialized,
        such as long-form technical writing, regulatory documents, or niche editorial formats, Imagine’s
        workflow excels at producing campaign-ready assets, not at drafting white papers or legal briefs. The
        same goes for businesses with minimal content needs: if you only post a few updates a year, the
        investment in workflow automation will not pay off. For those cases, single-use tools or manual
        methods may be enough.</p>
      <p className="text-base text-white shadow-text pt-3">
        For most small businesses in South Florida, the decision comes down to whether you want to build a
        repeatable, scalable content process that grows with your business. Imagine is strongest when you need
        to generate and repurpose assets across channels, maintain a unified brand presence, and keep
        production moving without hiring more staff. If you are ready to move beyond one-off posts and want
        your marketing to run like a system, without the agency price tag or the overhead of custom
        development, Imagine is worth a close look. The next step is to map your real content needs, review
        how your assets are currently managed, and see if your team would benefit from a workflow where the
        heavy lifting is handled by the platform, not by you.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-marketing-ai-content-generation-imagine-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>What do you need written: blog posts, ads, social posts or marketing emails?</li>
        <li>Who writes it now?</li>
        <li>About how many pieces a month do you publish now, and what is your goal?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-marketing-automation-platforms-ai-content-generation-imagine-xlink-blog${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/intelligent-content-generation-for-miami-how-to-save-time-and-scale-without-extra-hires" className="text-[#C83803] hover:underline">Content Generation Without New Hires</Link> covers what ImagineArt’s reference-based generation is proven to do, batch visuals, branded explainer videos and ad creative built from your own product photos rather than stock, and what it is not: a guarantee that generated assets outperform custom photography on every campaign. It also warns that creative drifts when the team uploads random images or skips review, so image approval has to be treated as seriously as copy review. The data phase in our <Link id={`tools-marketing-marketing-automation-platforms-ai-content-generation-imagine-xlink-pillar${idSuffix}`} href="/use-cases/marketing/marketing-automation-platforms/ai-content-generation" className="text-[#C83803] hover:underline">AI Content Generation</Link> guide, which asks you to collect your best product photos before starting, is the groundwork those workflows run on.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-should-choose-imagine-and-when-to-look-elsewhere" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Should Choose Imagine, and When to Look Elsewhere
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
              <h2 id="who-should-choose-imagine-and-when-to-look-elsewhere-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Should Choose Imagine, and When to Look Elsewhere
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
