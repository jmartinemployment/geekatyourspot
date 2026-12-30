import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCogs,
  faWrench,
  faCalendarCheck,
  faPlug,
  faUserCheck,
} from "@fortawesome/free-solid-svg-icons";

export default function ConfiguringSection() {
  const points = [
    { icon: faCogs, color: "text-[#C83803]", label: "Automated Site Audits" },
    { icon: faWrench, color: "text-white", label: "Custom SEO Brief Rules" },
    { icon: faCalendarCheck, color: "text-[#C83803]", label: "Scheduled Rank Alerts" },
    { icon: faPlug, color: "text-white", label: "Docs & CMS Add-Ons" },
    { icon: faUserCheck, color: "text-[#C83803]", label: "Team Role Permissions" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Semrush stands out because it lets a small business set up its own logic for how content gets planned,
        generated, and distributed. This is not a generic automation layer. Semrush’s rules and workflows are
        built for real content operations: what gets created, how it gets repurposed, and what triggers each
        step. Geek @ Your Spot LLC does the hands-on work to make sure these rules fit the way your team already
        works, not the other way around.</p>
      <p className="text-base text-white shadow-text pt-3">
        The first layer is the Content Toolkit. Here, you decide which topics matter, how to surface
        low-competition, high-demand ideas for your local market, and how to set up the AI Article Generator
        for full-length drafts that match your brand’s tone. Each workflow can be set to automatically draw
        from Semrush’s own keyword and topic intelligence, so you are not guessing what will drive traffic.
        This is where Geek @ Your Spot LLC configures the logic: which sources to trust, what content types to
        generate, and how to enforce brand voice and compliance rules in every output. For a small team, this
        means no more late-night debates about what to write or how to say it, brand rules get locked in as
        part of the workflow.</p>
      <p className="text-base text-white shadow-text pt-3">
        Automation in Semrush is not just about scheduling. It is about removing manual steps from the
        process. Once a content plan is set, Semrush can auto-generate social posts, emails, and Google
        Business Profile updates from a single article. The repurposing rules are configurable: you can set
        which formats are needed for each channel, how much to localize for South Florida, and which platforms
        to push to. Bulk scheduling means you can queue a month’s worth of posts in minutes, with each one
        following the same approval and compliance logic. This is where Geek @ Your Spot LLC sets up the triggers,
        what gets published automatically, what needs a manager’s sign-off, and how to route drafts for
        review.</p>
      <p className="text-base text-white shadow-text pt-3">
        Approval workflows in Semrush are tightly integrated with its automation engine. You can set up
        multi-step approvals based on content type, channel, or even dollar thresholds for paid campaigns. The
        platform supports rule-based routing, so an email campaign draft might go to the owner for review,
        while a social post can go live after a quick check by a marketing coordinator. Geek @ Your Spot LLC
        configures these workflows to fit your real org chart, not a generic template. This cuts down on
        bottlenecks and keeps content moving, even when the team is small.</p>
      <p className="text-base text-white shadow-text pt-3">
        Semrush also offers integration points with outside platforms. Out of the box, you can connect Google
        Analytics, Google Search Console, Google Ads, and Adobe Analytics. This lets you tie content
        performance directly to real business outcomes, traffic, conversions, and ad spend. Geek @ Your Spot LLC
        handles the mapping so data flows smoothly from your existing accounts into Semrush, with no manual
        re-entry or spreadsheet stitching. Where a business needs more, Semrush supports custom reporting and
        automation through its App Center, but it is a configuration-driven platform, not a code-first one.
        There is no open <GlossaryLink slug="software-development-kit" className="text-[#0B162A] hover:underline">SDK</GlossaryLink> or scripting language for deep custom development; the focus is on setting rules,
        automations, and integrations through the interface.</p>
      <p className="text-base text-white shadow-text pt-3">
        For businesses that want to extend Semrush, the main mechanism is adding specialized toolkits or apps
        from the App Center. Each add-on is designed for a specific function, local SEO, advertising,
        reporting, so you can layer in what you need without overcomplicating the stack. Geek @ Your Spot LLC
        helps you select and configure these extensions, making sure they solve a real problem in your
        workflow rather than just adding features for the sake of it.</p>
      <p className="text-base text-white shadow-text pt-3">
        In practice, what Geek @ Your Spot LLC delivers is a tailored environment: automation rules that match
        your approval process, content logic that reflects your audience and market, and integration that
        connects every channel you use. The result is that a small team in Miami-Dade or Broward can publish
        at the pace of a much larger one, without burning out or losing control. Semrush’s configuration is
        not a one-time setup. As your workflow shifts, Geek @ Your Spot LLC revisits the automation and approval
        rules, making sure your system keeps pace with your business. This is the difference between a tool
        that sits idle and one that returns hours to your week every month.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="configuring-semrush-rules-automation-and-extensions-that-make-it-work-for-small-teams" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Configuring Semrush: Rules, Automation, and Extensions That Make It Work for Small Teams
              </h2>
            </div>
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-7">
              <h2 id="configuring-semrush-rules-automation-and-extensions-that-make-it-work-for-small-teams-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Configuring Semrush: Rules, Automation, and Extensions That Make It Work for Small Teams
              </h2>
              {body}
            </div>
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
          </div>
        </div>
      </section>
    </>
  );
}
