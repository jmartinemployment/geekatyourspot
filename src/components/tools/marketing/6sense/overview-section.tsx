import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBrain, faBullseye, faChartLine, faBolt, faDatabase } from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function OverviewSection() {
  const points = [
    { icon: faBrain, color: "text-[#C83803]", label: "AI Lead Scoring" },
    { icon: faBullseye, color: "text-white", label: "Intent Signal Capture" },
    { icon: faChartLine, color: "text-[#C83803]", label: "Predictive Prioritization" },
    { icon: faBolt, color: "text-white", label: "Faster Follow-Up" },
    { icon: faDatabase, color: "text-[#C83803]", label: "Unified Pipeline Data" },
  ];
  const body = (idSuffix = "") => (<><p className="pt-3 text-base font-normal text-white shadow-text">6sense is an <GlossaryLink slug="ai">AI</GlossaryLink>-driven platform built to transform <GlossaryLink slug="lead-scoring">lead scoring</GlossaryLink> by accurately identifying and prioritizing high-potential <GlossaryLink slug="prospects">prospects</GlossaryLink>. In a competitive sales environment where time and resources are limited, 6sense offers a smarter alternative to manual prioritization by using advanced data analytics to surface precise insights into customer behavior and engagement.</p><p className="pt-3 text-base font-normal text-white shadow-text">Traditional <Link id={`tools-marketing-6sense-overview-ai-driven-lead-scoring${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/ai-lead-scoring" className="text-[#C83803] hover:underline">lead scoring</Link> often depends on subjective assessments and outdated data, which creates inefficiencies, slow follow-up, and missed opportunities. 6sense replaces that guesswork with AI that analyzes vast amounts of behavioral and intent data quickly and accurately, so sales teams can focus on leads most likely to convert, improve response times, and allocate resources to the opportunities that matter most.</p><p className="pt-3 text-base font-normal text-white shadow-text">For teams overwhelmed by manual scoring or fragmented data across their <GlossaryLink slug="crm">CRM</GlossaryLink> and marketing tools, 6sense brings clarity and speed. By automatically evaluating engagement patterns, demographic fit, and buying signals, it reduces the hours spent sorting low-potential prospects and helps ensure consistent, data-driven prioritization across the pipeline.</p><p className="pt-3 text-base font-normal text-white shadow-text">The strategic value is straightforward: fewer wasted touches, faster movement on high-intent accounts, and a more efficient sales workflow that turns data into revenue. With 6sense, lead prioritization becomes a proactive, intelligent process rather than a reactive administrative task.</p></> );
  return (<><section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden"><div className="container"><div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center"><div className="col-span-5 flex items-center justify-center"></div><div className="col-span-7"><h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="overview">Overview</h2></div><div className="col-span-12">{body()}</div></div></div></section><section className="min-h-screen bg-[#023059] text-white py-5 hidden lg:block"><div className="container"><div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center"><div className="col-span-5 flex items-center justify-center min-h-screen">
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
            </div><div className="col-span-7"><h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="overview-lg">Overview</h2>{body("-lg")}</div></div></div></section></> );
}
