import { ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/shared/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { contactContent } from "@/data/contactContent";
import { routes } from "@/routes/paths";

export function ContactHero() {
  return (
    <section className="contact-hero" aria-labelledby="contact-hero-title">
      <div className="contact-bg" aria-hidden>
        <span />
        <span />
        <span />
      </div>

      <Reveal className="contact-hero-copy" direction="left">
        <Badge>{contactContent.eyebrow}</Badge>
        <h1 className="text-display" id="contact-hero-title">
          {contactContent.title} <GradientText>{contactContent.highlight}</GradientText>
        </h1>
        <p>{contactContent.description}</p>

        <div className="contact-hero-actions">
          <Button asChild>
            <a href="mailto:info@allianzemedia.com">
              Send your brief
              <ArrowRight aria-hidden className="size-4" />
            </a>
          </Button>
          <Button asChild variant="secondary">
            <Link to={routes.services}>Explore services</Link>
          </Button>
        </div>

        <ul className="contact-trust-list" aria-label="Contact experience highlights">
          {contactContent.trustPoints.map((point) => (
            <li key={point}>
              <CheckCircle2 aria-hidden className="size-5" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="contact-benefit-panel" aria-label="Contact benefits and verified details">
          <div>
            <h2>Why start here?</h2>
            <ul>
              {contactContent.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
          <div className="contact-hero-details">
            <a href="tel:+971564081489">
              <Phone aria-hidden className="size-4" />
              +971 56 408 1489
            </a>
            <a href="mailto:info@allianzemedia.com">
              <Mail aria-hidden className="size-4" />
              info@allianzemedia.com
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal className="contact-form-shell" delay={0.12} direction="right">
        <ContactForm />
      </Reveal>
    </section>
  );
}
