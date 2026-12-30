import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserCheck,
  faEye,
  faChartLine,
  faCoins,
  faRocket,
} from "@fortawesome/free-solid-svg-icons";

export default function RightFitSection() {
  const points = [
    { icon: faUserCheck, color: "text-[#C83803]", label: "Built For Shopify & DTC" },
    { icon: faEye, color: "text-white", label: "Single Source Of Truth" },
    { icon: faChartLine, color: "text-[#C83803]", label: "Creative Profit Visibility" },
    { icon: faCoins, color: "text-white", label: "Free Entry Plan Available" },
    { icon: faRocket, color: "text-[#C83803]", label: "Proactive Budget Scaling" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="text-base text-white shadow-text pt-3">
        Triplewhale is best suited for small businesses running ecommerce on Shopify or operating as direct-to-consumer
        brands, especially those in Miami-Dade, Broward, and Palm Beach counties who need reliable ad spend optimization
        without a full-time analyst. If your business depends on knowing exactly which ads drive real sales, not just
        clicks or impressions, Triplewhale is a strong fit.</p>
      <p className="text-base text-white shadow-text pt-3">
        The businesses that see the most value are those struggling with mixed or duplicate reporting from Google, Meta,
        and other ad platforms. If you have ever found two dashboards each claiming credit for the same sale, or if you
        have wasted hours trying to match ad spend to actual revenue, Triplewhale&rsquo;s single source of truth solves
        that. Its server-level pixel captures every conversion, even when browser pixels fail, and its attribution
        models let you see the full customer journey, not just the last click. This is especially valuable for small
        teams who cannot afford to lose track of even a handful of sales each month.</p>
      <p className="text-base text-white shadow-text pt-3">
        Triplewhale is also a good match for businesses that want to optimize creative spend. If you are running dozens
        or hundreds of ad variations and need to know which ones are actually profitable, Triplewhale&rsquo;s creative
        analysis tools help you cut losing assets quickly and scale up winners. For example, brands like Whitelabeled
        and Dixxon Flannel Company have reduced reporting time by over 75% and saved up to 10 hours a week by using
        Triplewhale&rsquo;s Moby Agents to analyze creative performance at scale. This frees up your team to focus on
        strategy and growth, rather than manual reporting or guesswork.</p>
      <p className="text-base text-white shadow-text pt-3">
        If your business relies on predictive analytics to plan budget allocation and campaign strategy,
        Triplewhale&rsquo;s Compass module gives you a calibrated feedback loop using multi-touch attribution, marketing
        mix modeling, and incrementality testing. This is critical for businesses that want to move from reactive to
        proactive budget management, and for those who need to justify every dollar spent to owners or outside
        stakeholders.</p>
      <p className="text-base text-white shadow-text pt-3">
        However, Triplewhale is not the right fit for every business. If you do not run Shopify or a direct-to-consumer
        model, or if your sales process is mostly offline with little digital touch, you may not get the full benefit of
        its attribution and tracking features. Businesses that only run a handful of campaigns and do not need detailed
        attribution may find simpler, lower-cost tools adequate for their needs. If your team already has a dedicated
        data science function or a highly customized data warehouse, Triplewhale can complement but not replace those
        systems, its value is highest for lean teams that need clarity without heavy technical lift.</p>
      <p className="text-base text-white shadow-text pt-3">
        Some businesses expect a tool to handle every aspect of campaign management, including creative production, media
        buying, and human consulting. Triplewhale does not replace your agency or strategy team, it gives you the data
        and insight to make better decisions, but you still need someone to act on those insights. If you want a fully
        managed service with humans running your campaigns, Triplewhale is not that. Instead, it is a platform that
        empowers your existing team to work smarter, not a replacement for hands-on marketing execution.</p>
      <p className="text-base text-white shadow-text pt-3">
        Triplewhale&rsquo;s pricing model is friendly to small businesses, with a free plan that includes AI Visibility
        and paid tiers that scale with your store&rsquo;s gross merchandise value. This lets you start with no upfront
        commitment and upgrade as your needs grow. For teams with tight budgets, this is a safer entry point than
        platforms that charge a flat fee or a percentage of ad spend regardless of results.</p>
      <p className="text-base text-white shadow-text pt-3">
        If you are unsure whether Triplewhale fits your business, the next step is to map out your current pain points:
        Are you losing time reconciling conflicting reports? Do you need to know which creative assets are driving real
        sales? Are manual processes slowing down your ability to shift budget or cut wasted spend? If the answer to any
        of these is yes, Triplewhale is worth a close look. If your needs are basic, your ad budget is minimal, or your
        sales are not tracked online, you may be better served by a simpler reporting or bidding tool.</p>
      <p className="text-base text-white shadow-text pt-3">
        For small businesses in South Florida who want to get more from every ad dollar and stop guessing at what works,
        Triplewhale closes the gap between platform dashboards and real revenue. It returns hours to your team, gives you
        confidence in every optimization, and lets you scale your winners without second-guessing your data. Where your
        business sits on this spectrum, lean team, complex campaigns, need for clarity, will decide if Triplewhale is
        the right investment or if another approach fits better.</p>
      <p className="text-base text-white shadow-text pt-3">
        Answer these questions when <a id={`tools-marketing-ai-precision-lead-acquisition-triplewhale-right-fit-booking-your-free-consultation${idSuffix}`} href="#consultationAppointment2xl" className="text-[#C83803] hover:underline">booking
        your free consultation</a>.</p>
      <ul className="list-disc list-outside pl-3 space-y-2 text-base font-normal text-white shadow-text pt-3">
        <li>What should an ad get someone to do: call, book or buy?</li>
        <li>Where do you advertise now: Google, Facebook or another?</li>
        <li>Can you tell which ads bring in customers?</li>
      </ul>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 id="which-small-businesses-get-the-most-from-triplewhale-and-who-should-look-elsewhere" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Which small businesses get the most from Triplewhale, and who should look elsewhere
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
              <h2 id="which-small-businesses-get-the-most-from-triplewhale-and-who-should-look-elsewhere-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Which small businesses get the most from Triplewhale, and who should look elsewhere
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
