import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenNib, faMagnifyingGlass, faBolt, faPlug, faChartLine } from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function OverviewSection() {
  const points = [
    { icon: faPenNib, color: "text-[#C83803]", label: "AI Content Drafting" },
    { icon: faMagnifyingGlass, color: "text-white", label: "SEO Keyword Research" },
    { icon: faBolt, color: "text-[#C83803]", label: "Faster Workflows" },
    { icon: faPlug, color: "text-white", label: "Seamless Integration" },
    { icon: faChartLine, color: "text-[#C83803]", label: "Higher Visibility" },
  ];
  const body = (
    <>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        HubSpot AI is designed to revolutionize the way small businesses create <GlossaryLink slug="search-engine-optimization">SEO-optimized</GlossaryLink> content. For businesses in Miami-Dade, Broward, and Palm Beach counties, this tool offers a way to automate and enhance the <GlossaryLink slug="marketing-automation">content creation</GlossaryLink> process, making it more efficient and effective. Traditional content creation is often labor-intensive and prone to human error, which can lead to missed opportunities in search engine rankings. HubSpot AI addresses these challenges by leveraging artificial intelligence to streamline the workflow, allowing businesses to focus on strategic planning and creative content development.
      </p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        The platform offers a suite of features specifically tailored for SEO blog and article generation. By automating <GlossaryLink slug="keyword-density">keyword research</GlossaryLink>, content drafting, and optimization, HubSpot AI reduces the time and cost associated with traditional content creation methods. This allows businesses to produce high-quality content that is more likely to rank well on search engines, thereby increasing visibility and driving more traffic to their websites.
      </p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        HubSpot AI integrates seamlessly with existing marketing workflows, making it an ideal choice for businesses looking to enhance their digital marketing efforts without overhauling their current systems. It provides actionable insights and recommendations, helping users make <GlossaryLink slug="analytics">data-driven</GlossaryLink> decisions that can lead to better content performance and higher engagement rates. The platform is designed to be user-friendly, ensuring that even those with limited technical expertise can leverage its capabilities to improve their content strategy.
      </p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        In comparison to other tools, HubSpot AI offers a comprehensive solution that not only assists in content generation but also provides valuable insights into content performance and strategy optimization. This makes it a versatile tool for businesses aiming to stay competitive in the ever-evolving digital landscape.
      </p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="overview">
                Overview
              </h2>
            </div>
            <div className="col-span-12">
              {body}
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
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
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="overview-lg">
                Overview
              </h2>
              {body}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
