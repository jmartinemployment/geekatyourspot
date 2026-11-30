import { GlossaryLink } from "@/components/glossary/glossary-link";
export default function WhenToUseSection() {
  return (
    <section className="min-h-screen bg-[#8C4E2A] text-white py-5">
      <div className="container">
        <div className="grid min-h-screen grid-cols-12 gap-x-4 lg:place-items-center">
          <div className="col-span-7">
            <h2 className="text-white lg:text-[3.5rem] leading-[0.95] font-black font-[var(--font-sora)] shadow-text" id="when-to-use">When to Use</h2>
            <p className="pt-3 text-base font-normal text-white shadow-text">ContentStudio is particularly beneficial for businesses looking to maximize their content's lifespan without investing heavily in creating new material. It is ideal for small teams that need to maintain a consistent online presence but lack the resources for constant content production.</p>
            <p className="pt-3 text-base font-normal text-white shadow-text">Businesses that experience a drop in engagement after the initial release of content will find ContentStudio's capabilities advantageous. By repurposing existing content into various formats, companies can keep their audience engaged over a longer period. This is especially useful in industries where content relevance and timeliness are critical to maintaining customer interest.</p>
            <p className="pt-3 text-base font-normal text-white shadow-text">ContentStudio is also suitable for businesses that want to streamline their content management processes. Its <GlossaryLink slug="api-integration" className="text-[#0B162A] hover:underline">integration</GlossaryLink> with multiple platforms and automated scheduling features make it easier to manage content distribution, reducing the workload on marketing teams and allowing them to focus on strategic initiatives.</p>
            <p className="pt-3 text-base font-normal text-white shadow-text">In summary, ContentStudio is a valuable tool for any business seeking to enhance its content strategy through <GlossaryLink slug="machine-learning" className="text-[#0B162A] hover:underline">AI-driven</GlossaryLink> repurposing. It offers a cost-effective solution to extend the reach and impact of existing content, ultimately leading to increased engagement and business growth.</p>
          </div>
          <div className="col-span-5 flex items-center justify-center"></div>
        </div>
      </div>
    </section>
  );
}
