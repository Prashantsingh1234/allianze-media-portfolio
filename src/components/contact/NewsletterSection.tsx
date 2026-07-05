import { Mail } from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";

import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";
import { newsletterContent } from "@/data/contactContent";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      email
        ? "Thanks - your interest is noted. Live delivery will begin after the approved email provider is connected."
        : "Add an email address to preview the confirmation state.",
    );
  }

  return (
    <section className="newsletter-section" aria-labelledby="newsletter-title">
      <Reveal className="newsletter-card">
        <div>
          <span className="newsletter-eyebrow">{newsletterContent.eyebrow}</span>
          <h2 id="newsletter-title">{newsletterContent.title}</h2>
          <p>{newsletterContent.description}</p>
        </div>
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <label htmlFor="newsletter-email">Email address</label>
          <div>
            <Mail aria-hidden className="size-5" />
            <input
              id="newsletter-email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="name@company.com"
              type="email"
              value={email}
            />
            <Button type="submit">Notify me</Button>
          </div>
          {message ? <p role="status">{message}</p> : null}
        </form>
      </Reveal>
    </section>
  );
}
