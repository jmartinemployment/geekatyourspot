import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBan,
  faClipboardCheck,
  faClock,
  faCopy,
  faDatabase,
} from "@fortawesome/free-solid-svg-icons";
import { GlossaryLink } from "@/components/glossary/glossary-link";

export default function CleanEnrichSection() {
  const points = [
    { icon: faClipboardCheck, color: "text-white", label: "Normalize & verify contact fields" },
    { icon: faDatabase, color: "text-[#0B162A]", label: "Enrich with external company data" },
    { icon: faCopy, color: "text-white", label: "Merge duplicate lead records" },
    { icon: faBan, color: "text-[#0B162A]", label: "Filter out spam submissions" },
    { icon: faClock, color: "text-white", label: "Save time on data management" },
  ];

  const body = (idSuffix = "") => (
    <>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Sales teams often grapple with the challenge of messy data that leads to inaccurate lead scoring. Duplicate entries, incomplete details, and spam submissions can inflate lead counts, giving a false impression of success. This wastes valuable sales time and resources in chasing non-existent or unqualified leads. To address this pain point, AI tools can automate the cleaning, enriching, and de-duplicating of data, helping teams focus on genuine opportunities.
      </p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        <Link id={`tools-marketing-active-campaign-clean-enrich${idSuffix}`} href="/tools/marketing/marketing-automation-platforms/ai-personalized-email-campaigns/activecampaign" className="text-[#0B162A] hover:underline">
          ActiveCampaign
        </Link>
        &nbsp;offers automation to handle data cleaning by checking required fields and normalizing information like phone numbers and email addresses. This reduces the risk of errors from manual data entry and ensures that all data adheres to a consistent format, making it easier to manage and analyze.
      </p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Enriching records is another crucial step. It involves adding relevant information to your leads, which can improve the accuracy of your lead scoring model. For instance, tools like&nbsp;
        Apollo
        &nbsp;can append data such as company size or industry, giving you a fuller picture of the lead&apos;s potential value. This added context enhances decision-making, allowing your sales team to prioritize leads more effectively.
      </p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Duplicate entries are a common issue that can skew your lead scoring and reporting. AI-driven tools like&nbsp;
        <Link id={`tools-marketing-pipedrive-clean-enrich${idSuffix}`} href="/tools/marketing/pipedrive" className="text-[#0B162A] hover:underline">
          Pipedrive
        </Link>
        &nbsp;can automatically match and merge duplicate contacts, ensuring your CRM remains clean and reliable. This saves time and prevents sales reps from contacting the same lead multiple times, which can lead to a poor <GlossaryLink slug="customer-experience" className="text-[#0B162A] hover:underline">customer experience</GlossaryLink>.
      </p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        In addition to cleaning and de-duplicating, it&apos;s crucial to block obvious spam from entering your system.&nbsp;
        LeadSquared
        &nbsp;provides features to filter out spam submissions effectively, ensuring that your sales team spends time only on real <GlossaryLink slug="prospects" className="text-[#0B162A] hover:underline">prospects</GlossaryLink>. This helps in maintaining the integrity of your lead database and improves overall lead quality.
      </p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        These processes, when automated, not only save time but also enhance the accuracy and efficiency of your lead scoring efforts. In a hypothetical scenario, a small business implementing these AI tools could potentially see a 30% reduction in time spent managing data, allowing the sales team to shift focus towards nurturing and closing deals.
      </p>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        By leveraging the capabilities of AI to clean, enrich, and de-duplicate lead data, businesses can streamline their sales processes and improve their lead scoring accuracy, ultimately leading to better sales outcomes and increased revenue.
      </p>
      <h3 id={`data-cleaning-automation${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Data Cleaning Automation
      </h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Data cleaning is crucial to maintain the health of your lead database. Automated tools can ensure that every entry meets predefined criteria, such as the presence of a valid email address or a phone number, thereby reducing the chances of errors.
      </p>
      <h4 id={`normalization-of-contact-information${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Normalization of Contact Information
      </h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Normalization involves standardizing contact details, such as formatting phone numbers to a uniform structure. This allows for faster and more accurate searches and reporting.
      </p>
      <h4 id={`automated-field-verification${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Automated Field Verification
      </h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        AI can automatically verify fields to ensure that data entries are complete and accurate, which helps in reducing manual oversight and errors.
      </p>
      <h3 id={`enrichment-for-enhanced-lead-scoring${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Enrichment for Enhanced Lead Scoring
      </h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Enrichment enhances lead profiles by adding additional data points, such as social media links or industry type, giving a more comprehensive view of the lead&apos;s potential.
      </p>
      <h4 id={`using-external-data-sources${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Using External Data Sources
      </h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        External data sources can provide valuable insights, such as recent company news or financial reports, which can be used to assess the lead&apos;s viability.
      </p>
      <h4 id={`automated-data-appending${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Automated Data Appending
      </h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Automated data appending involves adding missing information to lead records, such as contact names or job titles, to improve the completeness of your database.
      </p>
      <h3 id={`de-duplication-for-database-integrity${idSuffix}`} className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        De-duplication for Database Integrity
      </h3>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        De-duplication ensures that each lead is unique within your system, preventing the waste of resources on redundant entries and improving the accuracy of reports.
      </p>
      <h4 id={`automated-duplicate-detection${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Automated Duplicate Detection
      </h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        AI systems can automatically detect and merge duplicate records based on predefined criteria, such as matching names and contact information.
      </p>
      <h4 id={`maintaining-data-consistency${idSuffix}`} className="text-white pt-2 text-[4vw] sm:text-2xl lg:text-2xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
        Maintaining Data Consistency
      </h4>
      <p className="pt-3 text-base font-normal text-white shadow-text">
        Consistent data ensures that your lead scoring models are accurate and reliable, enabling better decision-making and resource allocation.
      </p>
    </>
  );

  return (
    <>
      <section className="min-h-screen bg-[#025E73] text-white py-5 lg:hidden">
        <div className="container">
          <div className="grid min-h-screen grid-cols-12 gap-x-4 place-items-center">
            <div className="col-span-5 flex items-center justify-center">
            </div>
            <div className="col-span-7">
              <h2 id="clean-enrich-and-de-duplicate" className="text-white text-[6vw] sm:text-4xl md:text-5xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Clean, enrich, and de-duplicate
              </h2>
            </div>
            <div className="col-span-12">{body()}</div>
          </div>
        </div>
      </section>

      <section className="min-h-screen bg-[#025E73] text-white py-5 hidden lg:block">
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
              <h2 id="clean-enrich-and-de-duplicate-lg" className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
                Clean, enrich, and de-duplicate
              </h2>
              {body("-lg")}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
