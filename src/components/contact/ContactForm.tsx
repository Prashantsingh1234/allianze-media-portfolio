import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";

import {
  contactFormDefaultValues,
  contactFormSchema,
  type ContactFormFieldName,
  type ContactFormValues,
} from "@/components/contact/contactFormModel";
import { Button } from "@/components/ui/Button";
import { contactContent } from "@/data/contactContent";

type FieldErrorProps = {
  id: string;
  message?: string;
};

function FieldError({ id, message }: FieldErrorProps) {
  if (!message) {
    return null;
  }

  return (
    <p className="contact-field-error" id={id} role="alert">
      {message}
    </p>
  );
}

export function ContactForm() {
  const formId = useId();
  const [submitted, setSubmitted] = useState(false);
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<ContactFormValues>({
    defaultValues: contactFormDefaultValues,
    resolver: zodResolver(contactFormSchema),
  });

  const errorId = (name: ContactFormFieldName) => `${formId}-${name}-error`;

  async function onSubmit() {
    await new Promise((resolve) => window.setTimeout(resolve, 550));
    setSubmitted(true);
    reset();
  }

  return (
    <form className="contact-form" noValidate onSubmit={(event) => void handleSubmit(onSubmit)(event)}>
      <div>
        <p className="contact-form-kicker">Project inquiry</p>
        <h2>Start your growth brief.</h2>
        <p>
          Share the essentials so the team can understand the opportunity before the first reply.
        </p>
      </div>

      {submitted ? (
        <div className="contact-success" role="status">
          <strong>Inquiry captured.</strong>
          <span>
            Your brief is structured and ready for handoff. Until the live endpoint is connected,
            please also email info@allianzemedia.com for a verified response.
          </span>
        </div>
      ) : null}

      <div className="contact-form-grid">
        <label>
          <span>Full name</span>
          <input
            aria-describedby={errorId("fullName")}
            aria-invalid={Boolean(errors.fullName)}
            autoComplete="name"
            placeholder="Your name"
            {...register("fullName")}
          />
          <FieldError id={errorId("fullName")} message={errors.fullName?.message} />
        </label>

        <label>
          <span>Company / brand</span>
          <input
            aria-describedby={errorId("companyName")}
            aria-invalid={Boolean(errors.companyName)}
            autoComplete="organization"
            placeholder="Company name"
            {...register("companyName")}
          />
          <FieldError id={errorId("companyName")} message={errors.companyName?.message} />
        </label>

        <label>
          <span>Email</span>
          <input
            aria-describedby={errorId("email")}
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            placeholder="name@company.com"
            type="email"
            {...register("email")}
          />
          <FieldError id={errorId("email")} message={errors.email?.message} />
        </label>

        <label>
          <span>Phone</span>
          <input
            aria-describedby={errorId("phone")}
            aria-invalid={Boolean(errors.phone)}
            autoComplete="tel"
            placeholder="+971..."
            {...register("phone")}
          />
          <FieldError id={errorId("phone")} message={errors.phone?.message} />
        </label>

        <label>
          <span>Website</span>
          <input
            aria-describedby={errorId("website")}
            aria-invalid={Boolean(errors.website)}
            autoComplete="url"
            placeholder="https://example.com"
            type="url"
            {...register("website")}
          />
          <FieldError id={errorId("website")} message={errors.website?.message} />
        </label>

        <label>
          <span>Country / market</span>
          <input
            aria-describedby={errorId("country")}
            aria-invalid={Boolean(errors.country)}
            autoComplete="country-name"
            placeholder="UAE, GCC, India..."
            {...register("country")}
          />
          <FieldError id={errorId("country")} message={errors.country?.message} />
        </label>

        <label>
          <span>Service interest</span>
          <select
            aria-describedby={errorId("service")}
            aria-invalid={Boolean(errors.service)}
            {...register("service")}
          >
            <option value="">Choose a service</option>
            {contactContent.formOptions.services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          <FieldError id={errorId("service")} message={errors.service?.message} />
        </label>

        <label>
          <span>Budget range</span>
          <select
            aria-describedby={errorId("budget")}
            aria-invalid={Boolean(errors.budget)}
            {...register("budget")}
          >
            <option value="">Choose a range</option>
            {contactContent.formOptions.budgets.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
          <FieldError id={errorId("budget")} message={errors.budget?.message} />
        </label>

        <label>
          <span>Timeline</span>
          <select
            aria-describedby={errorId("timeline")}
            aria-invalid={Boolean(errors.timeline)}
            {...register("timeline")}
          >
            <option value="">Choose timing</option>
            {contactContent.formOptions.timelines.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </select>
          <FieldError id={errorId("timeline")} message={errors.timeline?.message} />
        </label>
      </div>

      <label className="contact-textarea">
        <span>Project details</span>
        <textarea
          aria-describedby={errorId("description")}
          aria-invalid={Boolean(errors.description)}
          placeholder="Tell us what you want to grow, launch, fix, or measure."
          rows={6}
          {...register("description")}
        />
        <FieldError id={errorId("description")} message={errors.description?.message} />
      </label>

      <label className="contact-consent">
        <input
          aria-describedby={errorId("consent")}
          aria-invalid={Boolean(errors.consent)}
          type="checkbox"
          {...register("consent")}
        />
        <span>
          I agree to be contacted about this inquiry using the details provided.
        </span>
      </label>
      <FieldError id={errorId("consent")} message={errors.consent?.message} />

      <Button
        className="contact-submit"
        disabled={isSubmitting}
        onClick={() => setSubmitted(false)}
        type="submit"
      >
        {isSubmitting ? "Preparing brief..." : "Request growth plan"}
        <Send aria-hidden className="size-4" />
      </Button>
    </form>
  );
}
