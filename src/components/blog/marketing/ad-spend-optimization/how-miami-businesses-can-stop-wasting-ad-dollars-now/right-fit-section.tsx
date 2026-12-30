import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBolt,
  faGavel,
  faListCheck,
  faScaleBalanced,
  faServer,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function RightFitSection() {
  const points = [
    { icon: faScaleBalanced, color: "text-white", label: "Right For Lean Teams" },
    { icon: faBolt, color: "text-[#0B162A]", label: "Fast Signal Response" },
    { icon: faGavel, color: "text-white", label: "Manual For Compliance" },
    { icon: faServer, color: "text-[#0B162A]", label: "Needs Clean CRM Data" },
    { icon: faListCheck, color: "text-white", label: "Four-Phase Pilot Rollout" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Automating Budget Ad Copy &amp; Message Validation is the right call when you face a daily reality where
        every ad dollar counts and you cannot afford to pay for live trial and error. If your team is stretched
        thin, your monthly ad spend is under $500, and you are running campaigns across Google, Meta or local
        platforms, automation lets you do more with less (<a id={`blog-marketing-budget-ad-copy-message-validation-right-fit-source-localiq-com${idSuffix}`} href="https://localiq.com/blog/local-ppc/" target="_blank" rel="noopener noreferrer" className="text-[#C83803] hover:underline">LocaliQ</a>,
        as of Oct 23, 2026). AI tools like Anyword and AdCreative filter out weak headlines and stale creative
        before you ever pay for a click, so you only spend on what has a proven shot at converting. Plai and Adzooma
        simplify the technical side, they set up <GlossaryLink slug="conversion-tracking">conversion tracking</GlossaryLink> and
        optimize budget allocation across channels, so you do not have to be a data expert to protect your spend.</p>
      <p className="text-base text-white shadow-text pt-3">
        The right time to automate is when you are running campaigns that need to adapt fast to changes in local
        search volume, platform rules, or customer behavior. If you find yourself spending hours every week just to
        check if your ads are working, or if you are not sure which message actually brought in a lead, automation
        pays off. LocaliQ’s unified dashboard, for example, shows in real time which ad generated each lead, so you
        can stop guessing and start doubling down on what works. Google Performance Max can shift micro-budgets
        automatically between Google Search, Maps, and social feeds as conversion signals change, so you never get
        caught flat-footed when a spike or a slump hits.</p>
      <p className="text-base text-white shadow-text pt-3">
        But automation is not always the answer. If your campaigns are highly seasonal, or if you have only a
        handful of offers that change once a year, manual validation may be enough. The same goes for cases where
        your audience is so niche that AI scoring and automated creative refreshes may not have enough data to work
        from. In these cases, a hands-on approach, reviewing each message, testing in small batches, and making
        changes by hand, can still beat the automated tools. And if you are in a compliance-heavy sector, or you
        have strict brand voice requirements that off-the-shelf AI cannot handle, manual review is the safer path.</p>
      <p className="text-base text-white shadow-text pt-3">
        Automation also has limits when your data is messy or your systems are not connected. If you lack clean
        conversion tracking, or if your <GlossaryLink slug="crm">CRM</GlossaryLink> is not feeding good data to your
        advertising tools, automated validation will be working blind. In these cases, the first investment is in
        getting your data pipeline right, tools like <Link id={`blog-marketing-budget-ad-copy-message-validation-right-fit-qualytics${idSuffix}`} href="/tools/business-operations/ai-data-quality-assessments/qualytics" className="text-[#C83803] hover:underline">Qualytics</Link> or <Link id={`blog-marketing-budget-ad-copy-message-validation-right-fit-great-expectations${idSuffix}`} href="/tools/business-operations/ai-data-quality-assessments/great-expectations" className="text-[#C83803] hover:underline">Great
        Expectations</Link> can help here. Only once your data is accurate and flowing can automation do its job.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you are ready to move forward, the next step is a structured, four-phase rollout. Start with a business
        objectives alignment: set your goals and decide what matters most, calls, leads, or appointments. Then audit
        your data quality; make sure your tracking and lead sources are solid, or fix them with a tool like
        LocaliQ’s dashboard or a data validation platform. Choose the right automation stack for your size and
        needs, Anyword for predictive copy scoring, AdCreative for brand-compliant visuals, Adzooma for unified
        control, Plai for plug-and-play optimization across channels, and Google Performance Max or LocaliQ for
        campaign automation and tracking. Finally, run a contained pilot; validate your results, measure your true
        savings or lift, and scale only what is proven.</p>
      <p className="text-base text-white shadow-text pt-3">
        Each of those tools is written up on its own page for a South Florida small business weighing it: <Link id={`blog-marketing-ad-spend-optimization-how-miami-businesses-can-stop-wasting-ad-dollars-now-xlink-1-anyword${idSuffix}`} href="/tools/marketing/marketing-automation-platforms/ai-content-generation/anyword" className="text-[#C83803] hover:underline">Anyword</Link> for the owner running Google, Facebook or X ads alone who wants copy scored before spending; <Link id={`blog-marketing-ad-spend-optimization-how-miami-businesses-can-stop-wasting-ad-dollars-now-xlink-1-adcreative${idSuffix}`} href="/tools/marketing/marketing-automation-platforms/ai-content-generation/adcreative" className="text-[#C83803] hover:underline">AdCreative</Link> for the team with no designer that needs ranked, on-brand creative; <Link id={`blog-marketing-ad-spend-optimization-how-miami-businesses-can-stop-wasting-ad-dollars-now-xlink-1-adzooma${idSuffix}`} href="/tools/marketing/ad-spend-optimization/ai-precision-lead-acquisition/adzooma" className="text-[#C83803] hover:underline">Adzooma</Link> for whoever checks Google, Meta and Microsoft budgets late at night and wants alerts on one dashboard, from a free plan; <Link id={`blog-marketing-ad-spend-optimization-how-miami-businesses-can-stop-wasting-ad-dollars-now-xlink-1-plai${idSuffix}`} href="/tools/marketing/ad-spend-optimization/ai-precision-lead-acquisition/plai" className="text-[#C83803] hover:underline">Plai</Link> for the non-technical owner who needs conversion tracking set up without code; <Link id={`blog-marketing-ad-spend-optimization-how-miami-businesses-can-stop-wasting-ad-dollars-now-xlink-1-localiq${idSuffix}`} href="/tools/marketing/ad-spend-optimization/ai-precision-lead-acquisition/localiq" className="text-[#C83803] hover:underline">LocaliQ</Link> for the service business that wants strict geographic targeting managed in the background; and <Link id={`blog-marketing-ad-spend-optimization-how-miami-businesses-can-stop-wasting-ad-dollars-now-xlink-1-google-performance-max${idSuffix}`} href="/tools/marketing/ad-spend-optimization/ai-precision-lead-acquisition/google-performance-max" className="text-[#C83803] hover:underline">Performance Max</Link> for the local business whose budget should follow conversions. Each page covers cost, integrations and where it is wrong.</p>
      <p className="text-base text-white shadow-text pt-3">
        That rollout is the full subject of our <Link id={`blog-marketing-ad-spend-optimization-how-miami-businesses-can-stop-wasting-ad-dollars-now-xlink-2-pillar${idSuffix}`} href="/use-cases/marketing/ad-spend-optimization/ai-precision-lead-acquisition" className="text-[#C83803] hover:underline">AI Precision Lead Acquisition</Link> guide: stating success as qualified leads, cost per click or response time before anything is built, the data review that surfaces duplicate CRM records, legacy campaigns and lead forms sending incomplete fields, why Plai and Adzooma are chosen for the bottleneck each resolves rather than for features, what you are asked to approve during a sandboxed pilot on a slice of your spend, and the thirty days of support that follow a full rollout while the automation meets seasonality and creative changes.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when <a href="#consultationAppointment2xl" id={`blog-marketing-budget-ad-copy-message-validation-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>What is your comfortable monthly ad spend right now, and what are you currently paying a human or agency to
          manage it?</li>
        <li>If we double your current volume of inbound leads next month, does your business have the internal staff to
          pick up the phone within 5 minutes, or will they sit in an inbox?</li>
        <li>Does your business draw customers from a tight 5-to-10 mile radius around a physical storefront, or are you
          chasing high-ticket contracts across all of Miami-Dade, Broward, and Palm Beach or nationally?</li>
        <li>How often do you refresh your ad graphics and text, and how do you currently figure out which image actually
          made money versus just getting empty clicks?</li>
        <li>When a new client pays you, can you track that specific invoice back to the exact Facebook ad or Google
          keyword they clicked three weeks ago, or is that a complete black box?</li>
        <li>Where is your customer data stored right now? Is it scattered across Gmail and paper folders, or do you have
          a CRM like Hubspot or Salesforce that updates automatically?</li>
      </ul>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#024059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="when-automation-is-the-right-move-for-budget-ad-copy-message-validation-and-when-it-is-not" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                When automation is the right move for Budget Ad Copy &amp; Message Validation, and when it is not
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#024059] text-white py-5 hidden lg:block">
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
              <h2 id="when-automation-is-the-right-move-for-budget-ad-copy-message-validation-and-when-it-is-not-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                When automation is the right move for Budget Ad Copy &amp; Message Validation, and when it is not
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
