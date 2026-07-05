import { z } from "zod";

/**
 * Contact-form validation is isolated from JSX so a future API/CRM integration can reuse
 * the exact same payload contract on the client boundary.
 */
export const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  companyName: z.string().trim().min(2, "Please enter your company or brand name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().optional(),
  website: z
    .string()
    .trim()
    .refine((value) => !value || /^https?:\/\/.+\..+/.test(value), {
      message: "Use a full URL starting with http:// or https://, or leave it blank.",
    }),
  country: z.string().trim().min(2, "Please add your country or market."),
  service: z.string().min(1, "Choose a service interest."),
  budget: z.string().min(1, "Choose a budget range."),
  timeline: z.string().min(1, "Choose a timeline."),
  description: z.string().trim().min(20, "Add at least 20 characters about the project."),
  consent: z.boolean().refine((value) => value, "Please confirm consent to be contacted."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
export type ContactFormFieldName = keyof ContactFormValues;

export const contactFormDefaultValues = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  website: "",
  country: "",
  service: "",
  budget: "",
  timeline: "",
  description: "",
  consent: false,
} satisfies ContactFormValues;
