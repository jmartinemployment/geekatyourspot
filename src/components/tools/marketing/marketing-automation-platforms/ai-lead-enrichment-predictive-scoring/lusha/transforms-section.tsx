import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowsRotate,
  faUserCheck,
  faGaugeHigh,
  faChartPie,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function TransformsSection() {

  const points = [
    { icon: faArrowsRotate, color: "text-[#C83803]", label: "Automated Record Updates" },
    { icon: faUserCheck, color: "text-white", label: "Verified Decision Makers" },
    { icon: faGaugeHigh, color: "text-[#C83803]", label: "Faster Speed To Lead" },
    { icon: faChartPie, color: "text-white", label: "Higher Conversion Rates" },
    { icon: faHandshake, color: "text-[#C83803]", label: "Sales Marketing Alignment" },
  ];
  const body = (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Lusha is built for small teams who cannot afford to waste time. Instead of spending hours researching
        and guessing, your sales reps get verified mobile numbers and direct emails that cut straight through
        the gatekeepers. The days of calling generic company lines and getting blocked by receptionists are
        over. Lusha drops the right contact data into your workflow so your team spends more time talking to
        decision-makers and less time chasing dead ends.</p>
      <p className="text-base text-white shadow-text pt-3">
        Manual prospecting slows everything down. Lusha automates the enrichment process by taking your
        existing lists, no matter how thin or outdated, and filling every gap with fresh, verified
        information. Hundreds of contacts can be enriched in seconds through Lusha’s
        bulk&nbsp;<GlossaryLink slug="api" className="text-[#0B162A] hover:underline">API</GlossaryLink>, turning a static CSV file into a ready-to-work
        hit list for your reps. This shift means your team can run more campaigns, reach more prospects, and
        do it all without burning hours on manual data entry or research. The result is simple: more pipeline,
        less busywork.</p>
      <p className="text-base text-white shadow-text pt-3">
        Every week, your&nbsp;CRM&nbsp;gets smarter, not older. Lusha
        automatically updates contact records when someone changes roles or moves companies. Your sales team
        is never left pitching to an empty seat or a departed executive. This real-time enrichment means your
        outreach is always relevant, and your campaigns skip the bounces that kill deliverability. When a key
        contact gets promoted or leaves, Lusha flags it, updates the record, and ensures your team is the
        first to know, not the last to find out.</p>
      <p className="text-base text-white shadow-text pt-3">
        Lusha’s predictive scoring goes beyond simple engagement metrics. It assesses leads based on verified
        firmographics, industry, company size, funding stage, seniority, and real buying signals, not just
        email opens or page views. This means your reps can prioritize the accounts most likely to buy, rather
        than wasting cycles on low-fit or cold prospects. The pipeline becomes a ranked, actionable list, with
        every lead scored on what actually matters for conversion.</p>
      <p className="text-base text-white shadow-text pt-3">
        Email campaigns are no longer a guessing game. Lusha checks every address for validity and risk before
        a single message goes out. Invalid and risky emails are flagged, so your sender reputation stays
        intact and bounce rates drop. This is not just about compliance, it is about protecting your brand and
        making sure your messages land where they matter.</p>
      <p className="text-base text-white shadow-text pt-3">
        For teams using chatbots, voice assistants, or multi-channel outreach, Lusha integrates directly with
        the tools you already run. Verified contact data flows into
        your&nbsp;CRM, your engagement platforms, and your outreach
        tools automatically. No more toggling between systems or copying data by hand. Every touchpoint,
        whether it is a chatbot conversation, a phone call, or an email sequence, starts with the right
        information, so your team can act faster and with more confidence.</p>
      <p className="text-base text-white shadow-text pt-3">
        Lusha also solves the invisible pipeline problem. The platform identifies which companies are visiting
        your website and enriches that data so you can see who is showing real intent. While the
        identification rate is limited for some small sites, even a handful of verified company visitors can
        turn into high-value conversations when you know exactly who to reach and how to contact them. Instead
        of letting 98% of your site visitors leave anonymously, you get a daily feed of warm prospects ready
        for outreach.</p>
      <p className="text-base text-white shadow-text pt-3">
        The impact is immediate. In the same Miami-Dade office, that Friday afternoon chaos shifts. Instead of
        cold-calling a list of unknowns, your team is working a ranked list of verified, high-fit leads,
        people who have shown intent, who are in the right roles, and who are reachable on the first try. No
        more wasted hours, no more manual research, and no more missed opportunities because of bad data.</p>
      <blockquote cite="https://www.lusha.com/blog/cold-calling-revops-sales-productivity/" className="mt-3 border-l-4 border-white/60 pl-4 italic text-base text-white shadow-text">
        Cold calling still works when powered by verified data and real intent.</blockquote>
      <p className="text-base text-white shadow-text pt-3">
        Lusha’s approach is not just about speed; it is about quality and consistency. Every record is
        enriched, scored, and validated before it hits your workflow. The system flags changes, updates roles,
        and ensures you are always working with the most current information. For a small business, this means
        less time cleaning lists and more time building relationships with the people who can actually buy.</p>
      <p className="text-base text-white shadow-text pt-3">
        Compliance is built in. Lusha’s data is professionally sourced, and opt-outs are honored
        automatically. You do not have to worry about running afoul of local regulations or sending to risky
        inboxes. The platform flags anything questionable before your team hits send, removing another layer
        of manual review and risk.</p>
      <p className="text-base text-white shadow-text pt-3">
        Lusha’s integrations with Salesforce, HubSpot, Zoho, and outreach tools like Salesloft and Outreach
        mean your data flows where you need it, when you need it. There is no need to rebuild your process
        from scratch. The enrichment engine plugs into your existing workflow, so your team can keep working
        the way they already do, just with better, faster, and more reliable data.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses in West Palm Beach, Broward, and Miami-Dade, the difference is clear. Lusha
        removes the detective work, the dead ends, and the data headaches. Your pipeline fills with real
        opportunities, your campaigns reach actual buyers, and your team spends its time where it counts:
        closing deals, not chasing ghosts.</p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="how-lusha-removes-the-busywork-from-ai-lead-enrichment-predictive-scoring" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How Lusha Removes the Busywork from AI Lead Enrichment and Predictive Scoring
              </h2>
            </div>
            <div className="col-span-12">{body}</div>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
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
              <h2 id="how-lusha-removes-the-busywork-from-ai-lead-enrichment-predictive-scoring-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                How Lusha Removes the Busywork from AI Lead Enrichment and Predictive Scoring
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
