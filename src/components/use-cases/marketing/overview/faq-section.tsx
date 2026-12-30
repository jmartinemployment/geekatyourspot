import Link from "next/link";
import { GlossaryLink } from "@/components/glossary/glossary-link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleQuestion } from "@fortawesome/free-solid-svg-icons";

export default function FAQSection() {
  return (
    <section className="min-h-screen bg-[#023059] text-white py-5">
      <div className="container">
        <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
          <div className="col-span-12">
            <h2 id="people-also-ask" className="text-white text-[6vw] sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              <FontAwesomeIcon
                icon={faCircleQuestion}
                className="mr-4 inline-block align-middle text-[#C83803]"
                style={{ width: "0.9em", height: "0.9em" }}
              />
              People Also Ask
            </h2>
          </div>
          <div className="col-span-12">
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 id="what-is-ai-business-workflow" className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is AI business workflow?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              An AI business workflow is a series of steps where artificial intelligence automates tasks and processes to improve
              efficiency. This can include data analysis, customer interactions, and marketing efforts, all designed to save time
              and reduce manual work. AI workflows allow businesses to streamline operations, make data-driven decisions, and
              enhance <GlossaryLink slug="customer-experience">customer experiences</GlossaryLink>.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 id="how-are-small-businesses-using-ai-for-marketing" className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How are small businesses using AI for marketing?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Small businesses use AI for marketing by automating customer service with chatbots, personalizing email campaigns,
              and optimizing ad placements. AI helps in analyzing customer data to create targeted marketing strategies, leading
              to better engagement and higher conversion rates. This approach helps small businesses compete with larger companies
              by providing efficient and cost-effective marketing solutions.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 id="what-is-the-ai-marketing-process" className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is the AI marketing process?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              The AI marketing process involves using artificial intelligence to collect and analyze data, automate marketing
              tasks, and personalize customer interactions. It includes steps like identifying target audiences, setting goals,
              creating content, and using AI tools to optimize campaigns. This process helps businesses deliver more relevant
              content, improve customer experiences, and increase return on investment.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 id="what-is-an-ai-workflow-in-simple-terms" className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is an AI workflow in simple terms?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              An AI workflow is a set of automated steps powered by artificial intelligence to complete tasks. In simple terms,
              it’s like having a virtual assistant that handles repetitive or complex processes, freeing up time for more
              strategic work. AI workflows can be applied to various business functions, making operations more efficient and
              reducing human error.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 id="how-do-i-start-ai-marketing" className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How do I start AI marketing?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              To start AI marketing, begin by identifying your marketing goals and the areas where AI can add value. Choose AI
              tools that fit your needs, such as chatbots for customer service or analytics platforms for data insights. Implement
              these tools in your marketing strategy and monitor their performance to make adjustments as needed. Training your
              team on these tools will also help maximize their effectiveness.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 id="which-ai-tool-is-best-for-small-business" className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Which AI tool is best for small business?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              The best AI tool for a small business depends on its specific needs and goals. For example, HubSpot offers
              comprehensive marketing automation, while&nbsp;<Link id="use-cases-marketing-overview-faq-hootsuite" href="/tools/marketing/marketing-automation-platforms/ai-content-planning/hootsuite" className="text-[#C83803] hover:underline">Hootsuite</Link>&nbsp;is great for social media management. Google Analytics provides
              valuable insights into customer behavior. Each tool serves different purposes, so businesses should evaluate their
              objectives and choose tools that align with their marketing strategies.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 id="what-is-the-30-rule-for-ai" className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is the 30% rule for AI?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              The 30% rule for AI is often mentioned in the context of setting realistic expectations for AI implementation
              success. It suggests that businesses should expect AI to automate or improve about 30% of tasks initially, while the
              rest still requires human oversight and input. This helps in planning for gradual integration and managing change
              effectively.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 id="why-do-85-of-ai-projects-fail" className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Why do 85% of AI projects fail?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Many AI projects fail due to unclear objectives, lack of proper data, and insufficient understanding of AI
              capabilities. Other reasons include inadequate planning, poor change management, and not aligning AI projects with
              business goals. Successful AI implementation requires clear goals, quality data, and ongoing evaluation to ensure
              the technology meets the desired outcomes.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
