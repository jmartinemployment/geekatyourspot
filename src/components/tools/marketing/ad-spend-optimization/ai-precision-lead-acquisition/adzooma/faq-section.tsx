import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function FaqSection() {
  return (
    <section className="min-h-screen bg-[#024059] text-white py-5">
      <div className="container">
        <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
          <div className="col-span-12">
            <h2 id="frequently-asked-questions" className="text-white text-[6vw] sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="col-span-12">
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is Adzooma?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Adzooma is a PPC management platform that helps small businesses audit, monitor, and optimize Google,
              Microsoft, and Meta advertising accounts. It brings audits, optimization tips, budget tracking,
              performance alerts, and reporting together in one place. This helps advertisers spot problems and find
              ways to improve results across all their connected ad accounts.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can I run and evaluate Google Performance Max (PMax) strategies in the dashboard?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Adzooma runs a full diagnostic check in minutes. It scans your linked Google, Meta, and Microsoft ad
              accounts and gives you a health score that shows high-impact issues, like broken tracking, paused
              conversion pixels, and budget leaks. This helps you quickly see where your Performance Max and other
              campaigns need attention.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What advertising platforms does Adzooma support?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Adzooma supports Google Ads, Microsoft Advertising, and Meta/Facebook Ads. Its dashboard lets you compare
              results and manage optimization tasks for all three. Some features may work differently depending on the
              platform.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Is Adzooma free?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Adzooma offers a free-forever plan. You do not need a credit card to get started. Paid plans give you
              more frequent analysis and extra features.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How much does Adzooma cost?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Adzooma&rsquo;s current pricing page lists three plans. The Free plan is $0 per month. The Silver plan is
              $69 per month or $700 per year. The Gold plan is $179 per month or $1,800 per year. Each plan offers
              different levels of reporting and opportunity analysis frequency.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is included in Adzooma&rsquo;s free plan?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              The Free plan gives you monthly PPC performance reports, opportunity analysis, limited optimization
              opportunities, one SEO profile, one web-metrics profile, three PPC alerts, budget tracking, and one user
              seat. You can connect unlimited advertising accounts.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How does Adzooma work?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              You connect your advertising accounts, and Adzooma checks the data to find issues and ways to improve. Its
              tools help you spot wasted spend, disapproved ads, tracking problems, underperforming campaigns, and ways
              to adjust budgets, bids, and targeting for better results.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Does Adzooma automatically optimize campaigns?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Adzooma gives you refreshed analysis, alerts, and actionable recommendations. It also has tools to help
              you apply improvements. Not every recommendation is automatic, and campaigns still need oversight.
              Recommendations update monthly on Free, weekly on Silver, and daily on Gold.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How is Adzooma different from using Google Ads directly?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Adzooma stands out by letting users manage Google, Microsoft, and Meta ad accounts in one place. It
              provides analysis, reporting, alerts, and budget tracking across these platforms. The vendor claims its
              recommendations go beyond what the ad platforms suggest, but that is their own statement, not an
              independent comparison.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can Adzooma help prevent advertising overspend?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Adzooma offers budget tracking to help monitor ad spend and spot pacing issues. It can send alerts for
              spending changes and other metrics. These features help with oversight, but they do not guarantee that
              overspending will never happen.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What alerts can Adzooma send?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Adzooma can alert users to changes in cost per acquisition, cost per click, and overall spending.
              Notifications are available by email and Slack. Paid plans allow custom alerts, while the Free plan
              includes three preset alerts and does not support custom ones.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Does Adzooma work with Performance Max?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Adzooma promotes a Performance Max toolkit that covers assets, exclusions, audiences, budgets, and
              product segmentation. Its homepage lists recommendations for negative keywords, targeting, and budget
              changes. It does not detail every campaign-level limit or workflow.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Does Adzooma help with ecommerce and Shopping ads?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Adzooma provides audits for product feeds and Shopping ads, points out stronger and weaker products,
              and offers suggestions to improve return on ad spend. These features aim to help, but they do not promise
              higher sales or profits.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Does Adzooma include SEO tools?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Adzooma includes SEO health audits and website-metrics reporting along with its PPC tools. The Free
              plan allows one SEO and one web-metrics profile, Silver allows five of each, and Gold offers unlimited
              profiles.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can agencies manage multiple clients with Adzooma?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. All plans let agencies connect unlimited advertising accounts. Silver and Gold plans also include
              unlimited user seats and branded performance reports, which are useful for teams working with clients.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Does Adzooma offer a partner program?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Adzooma currently advertises a certified partner program with support and perks. The website does not
              list commission rates, and past referral program details should not be relied on for current compensation
              terms.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Is Adzooma guaranteed to improve advertising results?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Adzooma does not guarantee specific results. It offers tools to find issues, cut waste, and help make
              campaigns more efficient, but it does not promise a set conversion rate, revenue increase, or return on ad
              spend.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Am I wasting advertising money without realizing it?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Adzooma helps you find <GlossaryLink slug="pay-per-click">pay-per-click</GlossaryLink> problems that may be hidden in your advertising accounts.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How would this make campaign management easier?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Adzooma lets you review Google, Microsoft, and Meta ad performance in one place. You do not have to switch
              between different dashboards.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What would improve in my day-to-day work?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              You will spend less time searching for problems and more time deciding what to fix next.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What should I do first?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Start with a free account. Connect your advertising account and review the first audit before you make any
              changes.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
