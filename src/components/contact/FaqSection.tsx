import { ChevronDown } from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";

import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { contactFaqs } from "@/data/contactContent";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    const currentHash = window.location.hash.replace("#", "");
    const hashIndex = contactFaqs.findIndex((faq) => getFaqId(faq.question) === currentHash);

    if (hashIndex >= 0) {
      setOpenIndex(hashIndex);
      document.getElementById(currentHash)?.scrollIntoView({ block: "center" });
    }
  }, []);

  function toggleFaq(index: number, id: string, isOpen: boolean) {
    setOpenIndex(isOpen ? -1 : index);

    if (!isOpen) {
      window.history.replaceState(null, "", `#${id}`);
    }
  }

  return (
    <section className="contact-section faq-section" aria-labelledby="faq-title">
      <Reveal>
        <SectionHeader
          eyebrow="FAQ"
          title="Fast answers before the first call."
          description="Short, transparent answers based only on the available company profile and current website implementation."
          titleId="faq-title"
        />
      </Reveal>

      <Reveal className="faq-list">
        {contactFaqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const faqId = getFaqId(faq.question);

          return (
            <div className="faq-item" id={faqId} key={faq.question}>
              <button
                aria-controls={panelId}
                aria-expanded={isOpen}
                onClick={() => toggleFaq(index, faqId, isOpen)}
                type="button"
              >
                <span>{faq.question}</span>
                <ChevronDown aria-hidden className="size-5" />
              </button>
              <div className="faq-panel" hidden={!isOpen} id={panelId}>
                <p>{faq.answer}</p>
              </div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}

function getFaqId(question: string) {
  return `faq-${question
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;
}
