import { Check, Copy, ExternalLink } from "lucide-react";

import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { contactMethods } from "@/data/contactContent";
import { useClipboard } from "@/hooks/useClipboard";

export function ContactInfoCards() {
  const { copiedId, copy } = useClipboard();

  return (
    <section className="contact-section" aria-labelledby="contact-methods-title">
      <Reveal>
        <SectionHeader
          eyebrow="Verified contact"
          title="Reach the team through profile-backed channels."
          description="Every live detail below is either verified from the company profile or clearly marked when the profile does not specify it."
          titleId="contact-methods-title"
        />
      </Reveal>

      <div className="contact-card-grid">
        {contactMethods.map((method, index) => (
          <Reveal className="contact-method-card" delay={index * 0.04} key={method.id}>
            <span className="contact-method-label">{method.label}</span>
            <strong>{method.value}</strong>
            <p>{method.description}</p>
            <div className="contact-method-actions">
              <a
                href={method.href}
                rel="noopener noreferrer"
                target={method.href.startsWith("http") ? "_blank" : undefined}
              >
                {method.action}
                {method.href.startsWith("http") ? <ExternalLink aria-hidden className="size-4" /> : null}
              </a>
              <button onClick={() => void copy(method.id, method.copyValue)} type="button">
                {copiedId === method.id ? (
                  <>
                    <Check aria-hidden className="size-4" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy aria-hidden className="size-4" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
