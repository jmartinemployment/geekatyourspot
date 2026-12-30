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
              How do you test ad copy and messages using AI on a low budget?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              The most effective way is to use synthetic audience testing along with a structured A/B or multi-variant
              framework. Start by using affordable or free AI tools like Rytr or Copy.ai to generate 20 to 30 different
              value propositions based on user hooks. Next, use predictive analytics to score these and pick the top 3 to
              5 versions. Finally, test those best options in your ad accounts with isolated budgets and non-overlapping
              audiences to get clear, live validation data.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Why does manual copy validation slow down AI marketing?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Manual validation is now the main bottleneck for most teams. Even though AI can make dozens of ad copy
              versions in seconds, the review process still depends on slow, subjective human approval. To speed things
              up, set clear validation criteria, such as a required predictive performance score, before creating assets.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is AI ad copy and message validation?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              AI ad copy generation creates the advertising text. Message validation checks if your intended audience
              understands the message, finds the offer relevant, believes the claim, and knows what to do next.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is the difference between writing better copy and validating a message?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Writing is about how an idea is expressed. Validation checks if the core idea is worth attention. For
              example, &quot;Affordable AC repair&quot; and &quot;AC repair appointments available today&quot; are
              different messages. Changing words or punctuation tests delivery, but comparing different benefits tests the
              real customer interest. It is best to test distinct messages and calls to action with enough volume to see
              what works.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Can I validate my advertising message for free?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              You can do some basic checks without paying for a special tool. Ask your current customers what they
              understand, or use an AI assistant to spot unclear language or missed objections. Just know that free
              feedback is not the same as feedback from your real target buyers. Free AI tools can help with copy, but
              free validation is not always representative.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How many ad versions should I test with a small budget?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Start with two distinct concepts. This keeps results clear and avoids spreading your budget too thin. Do not
              confuse this with mixing multiple headlines and descriptions in a single ad. Google’s dynamic ads mix
              assets, but that is not a true test of two complete messages.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              What is the cheapest way to test ad copy?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              With a very small budget, ask a relevant customer or community group for their opinion, or run a small poll.
              This gives you quick feedback, but remember, these people may not fully represent your target market.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              Is AI message testing better than A/B testing?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              They do different jobs. AI pretesting helps you quickly narrow your choices. A/B testing shows how real
              users respond. Use AI to shortlist, then confirm with a live test when it is worth the cost.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How many ad copy variations should I test?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Start with a small group that focuses on just one part of your message. Test the best options side by side.
              Avoid changing your headline, offer, and call to action all at once.</p>
            <hr className="border-t-1 border-[#C83803] my-6 text-[#C83803] w-full" />
            <h3 className="text-white pt-2 text-[5vw] sm:text-3xl lg:text-3xl leading-[0.95] font-black font-[var(--font-sora)] shadow-text">
              How do I choose a low-cost ad copy testing tool?
            </h3>
            <p className="text-base text-white shadow-text pt-3">
              Look at how the tool charges, who reviews the copy (a person or AI), what audience targeting it supports,
              how fast it delivers results, and if it gives you just a score or real feedback you can use.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
