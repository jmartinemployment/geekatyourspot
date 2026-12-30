import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faRobot, faChartLine, faUsers, faRocket } from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function OverviewSection() {
  const points = [
    { icon: faFilter, color: "text-[#C83803]", label: "Visual Sales Pipeline" },
    { icon: faRobot, color: "text-white", label: "AI Lead Scoring" },
    { icon: faChartLine, color: "text-[#C83803]", label: "Data-Driven Focus" },
    { icon: faUsers, color: "text-white", label: "Built for SMB Teams" },
    { icon: faRocket, color: "text-[#C83803]", label: "Intuitive Adoption" },
  ];
  const body = (idSuffix = "") => (
    <>
      <p className="pt-3 text-base font-normal text-white shadow-text">Pipedrive is a sales management tool designed to help businesses streamline their sales processes and improve <GlossaryLink slug="lead-scoring">lead scoring</GlossaryLink> accuracy. It offers a user-friendly interface and robust features that assist sales teams in identifying and prioritizing high-potential leads efficiently, making it easier to focus effort where it counts.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">In the competitive world of sales, identifying which leads to pursue can be daunting. Traditional methods often rely on subjective judgment and outdated spreadsheets, leading to inefficiencies and missed opportunities. Pipedrive changes this by offering <GlossaryLink slug="machine-learning">AI-powered</GlossaryLink> lead scoring capabilities that provide a more accurate and data-driven approach, analyzing data patterns and customer interactions behind the scenes.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">Pipedrive&apos;s AI-driven&nbsp;<Link id={`tools-marketing-pipedrive-overview-ai-driven-lead-scoring${idSuffix}`} href="/blog/marketing/marketing-automation-platforms/ai-lead-scoring" className="text-[#C83803] hover:underline">lead scoring</Link>&nbsp;analyzes data patterns and customer interactions to prioritize leads most likely to convert. This automation helps sales teams focus their efforts on high-value <GlossaryLink slug="prospects">prospects</GlossaryLink>, saving time and reducing manual errors that come from hand-sorting lists.</p>
      <p className="pt-3 text-base font-normal text-white shadow-text">Pipedrive is particularly beneficial for small to medium-sized businesses looking to optimize their sales processes without the complexity of larger <GlossaryLink slug="crm">CRM</GlossaryLink> systems. If your team is overwhelmed by lead volume and struggling to identify those worth pursuing, Pipedrive&apos;s AI capabilities can streamline prioritization while keeping the experience intuitive for everyday sales users.</p>
    </>
  );
  return (
    <>
      <section className="min-h-screen bg-[#023059] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center"></div>
            <div className="col-span-7">
              <h2 className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="overview">Overview</h2>
            </div>
            <div className="col-span-12">{body()}</div>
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
            </div><div className="col-span-7">
              <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="overview-lg">Overview</h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
