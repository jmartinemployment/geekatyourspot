import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleQuestion } from "@fortawesome/free-solid-svg-icons";

export default function FaqSection() {
  return (
    <section className="min-h-screen bg-[#025E73] text-white py-5">
      <div className="container">
        <div className="grid min-h-screen grid-cols-12 place-items-center gap-x-4">
          <div className="col-span-12">
            <h2 id="frequently-asked-questions" className="text-white text-[6vw] sm:text-4xl md:text-5xl lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              <FontAwesomeIcon icon={faCircleQuestion} className="mr-4 inline-block align-middle text-[#0B162A]" style={{ width: "0.9em", height: "0.9em" }} />
              Frequently Asked Questions
            </h2>
          </div>
          <div className="col-span-12">
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Will optimization reduce my advertising bill?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Not necessarily. Optimization may recommend reducing waste, keeping your budget steady, or even spending
              more on campaigns that meet your goals. The real question is whether your spending brings results that
              matter, not just if your bill goes down.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can you guarantee more leads or a specific return?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              No responsible provider should guarantee a certain result without clear conditions and evidence. Geek @
              Your Spot works with you to set a baseline, run a controlled rollout, and agree on how you&rsquo;ll
              measure success. That could mean tracking cost per lead, cost per customer, or sales value, not a
              promised percentage improvement.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Doesn&rsquo;t Google already optimize my ads?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Google Smart Bidding uses AI to adjust your bids for conversions or value. Any extra tool should fill
              a real gap, such as giving you cross-account oversight, better budget controls, or reporting that helps
              you see business results. Geek @ Your Spot will help you find out if you need more before suggesting
              another subscription.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is a good cost per lead for my business?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              A good target depends on how many leads turn into customers and what each customer is worth to your
              business. For example, if you can spend $200 to get a new customer and one in five leads becomes a
              customer, that means a $40 cost per lead uses up your full budget. This is just an example, your own
              numbers and software costs must be factored in.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How will I know which ads generate paying customers?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              You need to connect your ad interactions to what happens in your sales, booking, or ecommerce system. For
              businesses where a website lead becomes a sale later, Google&rsquo;s enhanced conversions for leads can
              use offline sales data. The setup needs to fit your current systems and how you handle your data.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Why am I getting leads but not customers?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              This needs a closer look. Geek @ Your Spot would check if the leads are a good fit, if your team responds
              well, and if your offer and sales funnel convert those leads. We also review what your ad system marks as
              a conversion. Getting an inquiry is not the same as closing a sale, and Google lets you connect later
              sales back to the original ad click.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Do I need a CRM before we start?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              You do not need a CRM to begin the assessment. What matters is having a reliable way to track what happens
              after each inquiry. Geek @ Your Spot will look at your current booking, sales, or customer system first.
              If you have a CRM, it can help connect sales results to earlier ad interactions.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What if our tracking is incomplete or inaccurate?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              The first step is a tracking review, not automatic changes to your ad budget. Optimization tools rely on
              good data about what matters to your business. If the data is off, your ad money may go toward the wrong
              goals, so we always start by making sure your tracking shows the real outcomes.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Do I still need someone managing the advertising?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Yes. Our service keeps a person in charge of your advertising goals, tracking quality, what changes are
              allowed, and reviews of the results. The software can handle routine budget adjustments, but you still
              need someone to decide if your targets and rules make sense. Automated optimization only works when you
              have the right settings, data connections, and ongoing oversight.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can we keep our current agency and use your optimization service?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Possibly, depending on how responsibilities are divided. We would work out exactly who handles bids,
              budgets, tracking, approvals, and reporting. We do not add another system that makes campaign changes
              without your agency&rsquo;s knowledge or without a clear, agreed process.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
