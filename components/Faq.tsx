import SectionHead from "./SectionHead";

const faqs = [
  {
    q: "Our internet is unreliable. Will this actually work?",
    a: "That is the condition we design for, not an edge case we handle afterwards. Staff keep entering data on the device when the network is down; the system reconciles and reports when it returns. The preview at the top of this page is that behaviour, not an illustration of it — switch it offline and watch the queue.",
  },
  {
    q: "What does a project cost, and how long does it take?",
    a: "Scoped work is quoted as a fixed price after the first conversation and a written scope, so you see the number before anything is built. A focused automation is usually a matter of weeks; a full operations system is staged with dates rather than one distant deadline.",
  },
  {
    q: "What happens if we stop working with you?",
    a: "You keep the system. Code, data and hosting accounts are in your name from the start, with documentation written for whoever comes next. We would rather be kept because the work is good than because leaving is expensive.",
  },
  {
    q: "Can you take over a system someone else built?",
    a: "Often, yes. We start with a short review of the existing code and data, then tell you whether it is worth maintaining, refactoring or replacing — including when the honest answer costs us the larger job.",
  },
  {
    q: "Do you work with clients outside Abuja?",
    a: "Yes. Work is delivered remotely with scheduled site visits where the project needs them — installation, staff training, handover. Distance has never been the constraint; unclear scope has.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <SectionHead
          eyebrow="FAQs"
          title="Frequently asked questions"
          support="The questions that come up in almost every first conversation, answered the way we would answer them on a call."
        />

        <div className="mx-auto mt-11 grid max-w-[840px] gap-3">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}
                     className="group rounded-[14px] border border-line open:border-brand">
              <summary className="flex cursor-pointer items-center justify-between gap-6 px-6 py-5
                                  text-[15.8px] font-semibold tracking-[-0.02em]
                                  marker:content-[''] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="flex-none font-mono text-[19px] text-brand">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">–</span>
                </span>
              </summary>
              <p className="px-6 pb-5 text-[14.2px] leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}