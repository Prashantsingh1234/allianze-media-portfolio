import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { FaqSection } from "@/components/contact/FaqSection";

describe("FaqSection", () => {
  it("opens accordion items and writes a deep-link hash", async () => {
    const user = userEvent.setup();
    render(<FaqSection />);

    const servicesQuestion = screen.getByRole("button", {
      name: /which services can allianze media help with/i,
    });
    await user.click(servicesQuestion);

    expect(servicesQuestion).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/branding, social media marketing/i)).toBeInTheDocument();
    expect(window.location.hash).toBe(
      "#faq-which-services-can-allianze-media-help-with",
    );
  });
});
