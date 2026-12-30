import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faDatabase,
  faSliders,
  faCalendarCheck,
  faArrowTrendUp,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";

export default function PreparingSection() {
  const points = [
    { icon: faBullseye, color: "text-[#C83803]", label: "Map Clear Objectives" },
    { icon: faDatabase, color: "text-white", label: "Clean Business Data" },
    { icon: faSliders, color: "text-[#BF5934]", label: "Configure Brand Voice" },
    { icon: faCalendarCheck, color: "text-[#C83803]", label: "Weekly Review Cadence" },
    { icon: faArrowTrendUp, color: "text-white", label: "40% Lower Content Costs" },
    { icon: faRocket, color: "text-[#BF5934]", label: "Scale Without Overhead" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        The next step is not to buy a tool or sign up for a trial. It is to map your actual business
        objectives and decide what &quot;done&quot; looks like for your content workflow. Start with the
        measurable outcomes you want, more inbound leads, less time spent on social posts, higher open rates
        on emails. List the channels that matter and the volumes you need, whether it is two blog posts a
        month or a full calendar of daily LinkedIn, Instagram, and Google updates. This groundwork keeps you
        from chasing features you will never use and ensures the system fits your real business, not a
        software demo.</p>
      <p className="text-base text-white shadow-text pt-3">
        Once your objectives are clear, the process moves to&nbsp;data
        quality. Gather the assets you already have: service descriptions, old blog drafts,
        customer FAQs, recorded webinars, and even social captions that performed well. Each AI Content Generation rollout that works starts with a structured review of what is usable, what needs
        updating, and what is missing. Tools like Koala and Scalenut are only as effective as the business
        context you provide. If your service descriptions are outdated or your contact data is in ten
        different spreadsheets, put the time into cleaning that up. If you need visuals, collect your best
        product photos or campaign images before starting with Imagine.</p>
      <p className="text-base text-white shadow-text pt-3">
        With data in hand, the next expectation is that this is not a &quot;flip the switch and walk
        away&quot; project. Expect to spend the first week or two working with your consultant to configure
        the tools, set up brand voice profiles, train the system on your actual service lines, and review
        first drafts. Each tool has its specialty: Castmagic for repurposing audio and video into content,
        Rytr for quick-turn social captions and emails, Jasper and Anyword for cross-channel campaign
        messaging, Frase for building complete, question-driven articles, and Copy.ai for multi-step,
        multi-channel workflow automation. The tools are only as good as the setup process and your
        willingness to review and approve outputs as they start flowing.</p>
      <p className="text-base text-white shadow-text pt-3">
        The teams that see the most value from AI Content Generation are the ones that treat it as a
        living system. They dedicate a short weekly slot to review and approve drafts, update service details,
        and refine their tone. When a team does this, the system starts paying off fast: blog posts and social
        updates go out on schedule, emails are tailored to actual customer segments, and sales pages stay
        current with real offers. The friction of &quot;what do we say this week?&quot; disappears. Instead,
        you get a steady stream of content that matches your brand, speaks to your market, and builds
        authority, without burning out your staff or adding headcount.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you get it right, you can expect concrete results. In the first month, most small teams see a full
        calendar of scheduled posts and emails with less than two hours a week spent on content. Sales teams
        get consistent, brand-aligned collateral. Marketing sees a drop in missed campaign windows and a jump
        in local engagement. The back office spends less time chasing updates or correcting errors because the
        system is pulling from one source of truth. Costs drop by 40%, and productivity can triple, real
        numbers from the operator’s own published figures. The level of stress drops, and the digital presence
        starts working for you, not against you.</p>
      <p className="text-base text-white shadow-text pt-3">
        For the business owner in that South Florida office, the second month looks different. The team is not
        scrambling to fill the calendar or chasing late content. Instead, they are spending Friday afternoons
        closing new leads, not worrying about whether the website or Instagram has gone dark. The content
        system is running, the brand is showing up consistently, and the team is free to focus on what moves
        the business forward. That is the mark of a successful AI Content Generation rollout, a
        system that pays for itself by giving you back your time and letting you scale like a business three
        times your size, without the overhead.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`use-cases-marketing-ai-content-generation-preparing-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>Walk me through your current process from a raw marketing idea to a published asset, who writes it, who reviews it, and how many different systems or documents do they switch between?</li>
        <li>When you create a primary content piece (like a long-form article or case study), what is your process for transforming it into emails, LinkedIn updates, or Meta ads? Is that handled manually or skipped entirely due to time constraints?</li>
        <li>Are your marketing assets heavily dependent on data from other departments, such as active accounting inventory,&nbsp;CRM&nbsp;pipelines, or technical spec sheets?</li>
        <li>How are you currently measuring the success of your copy? Are you optimizing primarily for organic search rankings (SEO traffic) or are you actively spending money on paid local ads where every click costs you?</li>
        <li>Have you ever run an ad campaign where the traffic was high but conversions were low? How did you figure out if the weak link was your targeting or the written copy itself?</li>
        <li>When your team writes headlines or call-to-actions, are they relying on creative intuition, or do you have a framework to test what phrases resonate best with your specific demographic?</li>
        <li>How do you currently ensure that external freelancers or junior staff don&#39;t accidentally publish content containing incorrect business facts, outdated pricing, or off-brand messaging?</li>
        <li>Do you have a documented brand voice guide, style guide, or a repository of highly successful past campaigns that you want your AI system to explicitly replicate?</li>
        <li>Do you operate in a regulated industry or niche where your content must pass strict legal, compliance, or quality reviews before going live?</li>
        <li>Who on your current team will be the primary users interacting with this software daily? What is their comfort level with learning new digital platforms or formatting web code?</li>
        <li>How many hours per week is your team currently losing to repetitive administrative formatting, scheduling across multiple social channels, or copy-pasting text variants?</li>
        <li>Are you looking for a system that plugs directly into your existing text editors and website builders (like WordPress or Shopify), or do you want a self-contained workspace that also handles distribution and tracking?</li>
        <li>If we could safely double your weekly marketing output while cutting the turnaround time in half, what would that shift mean for your sales pipeline this quarter?</li>
        <li>What are you currently spending on external copywriters, content agencies, or specialized software tools that this implementation could potentially consolidate or replace?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Before you take those output figures on faith, read what the vendors themselves publish and where it stops. Our post <Link id={`use-cases-marketing-marketing-automation-platforms-ai-content-generation-xlink-blog${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/intelligent-content-generation-for-miami-how-to-save-time-and-scale-without-extra-hires" className="text-[#C83803] hover:underline">Content Generation Without New Hires</Link> goes through Rytr’s claim of 50 hours and $1,000 saved a month inside a 25,000-word limit, Anyword’s predictive scoring of ad copy before a dollar is spent, Hootsuite’s engagement tracking by network, Castmagic’s extraction of posts and emails from recordings, and what none of them promise: a clear offer, a unique selling proposition, or a campaign that beats a human expert when the input is generic. It also explains why data quality sits second in the four phases, because automating scattered business facts only scales the errors.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="what-to-do-next-and-what-to-expect-if-you-get-it-right" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                What to Do Next, and What to Expect If You Get It Right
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
              <h2 id="what-to-do-next-and-what-to-expect-if-you-get-it-right-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                What to Do Next, and What to Expect If You Get It Right
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
