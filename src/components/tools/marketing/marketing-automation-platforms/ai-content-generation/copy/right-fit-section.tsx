import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserCheck,
  faRocket,
  faClipboardCheck,
  faShieldHalved,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Multi-Channel Teams" },
    { icon: faRocket, color: "text-white", label: "Atomize Core Articles" },
    { icon: faShieldHalved, color: "text-[#C83803]", label: "Strict Approval Chains" },
    { icon: faClipboardCheck, color: "text-white", label: "Needs Clear Strategy" },
    { icon: faCalendarCheck, color: "text-[#C83803]", label: "Book Free Consultation" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Copy.ai is built for small to medium-sized teams that want to scale their content output without
        hiring a full agency or expanding their headcount. If you are a business owner, marketer, or
        operations lead in Miami-Dade, Broward, or West Palm Beach, and your team juggles dozens of tasks a
        week, Copy.ai is designed to give you back those lost hours spent on blank pages and last-minute blog
        posts. Its workflows fit best where the pressure is on to publish regularly across multiple channels,
        website, social, email, without sacrificing brand consistency or relevance.</p>
      <p className="text-base text-white shadow-text pt-3">
        The strongest fit for Copy.ai is a team that already knows what good content looks like for their
        business but cannot keep up with the volume or variety required to stay visible in a local market. If
        you have ever missed a week of social posts because nobody had time to write them, or if your email
        list goes cold for months at a time, Copy.ai can automate the heavy lifting. The platform’s AI agents
        take your best examples and turn them into reusable templates that anyone on your team can trigger, so
        you are never stuck waiting for a freelancer or blocked by a creative dry spell.</p>
      <p className="text-base text-white shadow-text pt-3">
        Copy.ai is also a good fit for teams that need to maintain a strict brand voice across many hands. If
        you have multiple people contributing to content, whether it’s marketing, sales, or <GlossaryLink slug="customer-support">customer support</GlossaryLink>,
        Copy.ai’s Infobase and Brand Voice features keep every asset on-message. This matters most for
        businesses that have grown beyond a single owner writing everything, but are not big enough to justify
        a full-time content manager. The system enforces your standards automatically, so you do not have to
        review every draft or worry about off-brand messaging slipping through.</p>
      <p className="text-base text-white shadow-text pt-3">
        Where Copy.ai is less suited is for teams looking for a one-off writing tool or a simple template
        generator. If your needs are limited to the occasional blog post or you prefer to write everything by
        hand, Copy.ai’s automation and workflow features may be more than you need. The platform shines in
        environments where content is a regular, repeatable part of your marketing and sales engine. It is not
        a replacement for deep subject-matter expertise or for highly technical, compliance-heavy writing that
        requires human oversight at every step. While Copy.ai can speed up first drafts and repurpose assets
        across channels, you still need someone to provide feedback and approve final outputs, AI can get you
        90% of the way, but the last mile is always a human job.</p>
      <p className="text-base text-white shadow-text pt-3">
        Copy.ai is also not the right choice if you are looking for a bare-bones, lowest-cost solution with no
        integration or workflow needs. There are cheaper, simpler tools for generating one-off social captions
        or ad copy. Where Copy.ai stands out is in its ability to automate complex, multi-step workflows and
        to integrate with the rest of your tech stack. If your business is not ready to invest in process
        improvement or you only need a handful of assets each month, you may not see the full value of what
        Copy.ai offers.</p>
      <p className="text-base text-white shadow-text pt-3">
        For teams that are ready to move beyond manual drafting and want to scale up content without scaling
        up costs, the next step is to look at how Copy.ai fits into your real environment. This is where Geek @ Your Spot LLC comes in. The implementation process starts with a close review of your current content
        workflows, your data sources, and your publishing stack. The goal is to configure Copy.ai so it works
        with what you already use, whether that’s your&nbsp;CRM,
        project management tool, or email platform. The consultancy handles the mapping, setup, and training,
        so your team can start generating on-brand content within days rather than weeks.</p>
      <p className="text-base text-white shadow-text pt-3">
        The decision is about more than features or price. It is about whether you want to keep content as a
        manual, ad-hoc task that sits on one person’s desk, or turn it into a repeatable, scalable process
        that delivers results every week. Copy.ai is for teams that are tired of falling behind on content,
        tired of paying for outside help that doesn’t deliver, and ready to make content a real asset in their
        business. If that sounds like your business, the next move is to see how Copy.ai’s workflows can be
        tailored to your needs, no generic templates, no one-size-fits-all promises, just a system that fits
        your market, your brand, and your goals.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions
        when&nbsp;<a href="#consultationAppointment2xl" id={`tools-marketing-ai-content-generation-copy-right-fit-booking-your-free-consultation${idSuffix}`} className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>What do you need written: blog posts, ads, social posts or marketing emails?</li>
        <li>Who writes it now?</li>
        <li>About how many pieces a month do you publish now, and what is your goal?</li>
      </ul>
      <p className="text-base text-white shadow-text pt-3">
        Our post <Link id={`tools-marketing-marketing-automation-platforms-ai-content-generation-copy-xlink-blog${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/intelligent-content-generation-for-miami-how-to-save-time-and-scale-without-extra-hires" className="text-[#C83803] hover:underline">Content Generation Without New Hires</Link> describes what Copy.ai’s Content Agent Studio does with a finished article, atomizing it into LinkedIn posts, nurture sequences and SMS scripts in an approved voice, and why its approval chains and publishing permissions matter, because projects fall apart when everyone can edit the brand voice and approvals live in chat threads. It also keeps the boundary that no tool replaces a clear offer or a marketing plan. The four phases in our <Link id={`tools-marketing-marketing-automation-platforms-ai-content-generation-copy-xlink-pillar${idSuffix}`} href="/use-cases/marketing/marketing-automation-platforms/ai-content-generation" className="text-[#C83803] hover:underline">AI Content Generation</Link> guide, especially the first weeks spent configuring tools and reviewing outputs, are where a multi-step workflow like this gets built rather than bought.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="who-copy-ai-is-right-for-who-it-is-not-and-what-to-do-next" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Copy.ai Is Right For, Who It Is Not, and What to Do Next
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
              <h2 id="who-copy-ai-is-right-for-who-it-is-not-and-what-to-do-next-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Who Copy.ai Is Right For, Who It Is Not, and What to Do Next
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
