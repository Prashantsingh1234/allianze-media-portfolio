import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ContactForm } from "@/components/contact/ContactForm";

describe("ContactForm", () => {
  it("shows inline validation for an empty submission", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: /request growth plan/i }));

    expect(await screen.findByText(/please enter your full name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/add at least 20 characters/i)).toBeInTheDocument();
  });

  it("accepts a valid inquiry and shows the success state", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText(/full name/i), "Priya Sharma");
    await user.type(screen.getByLabelText(/company \/ brand/i), "Allianze Test Brand");
    await user.type(screen.getByLabelText(/^email$/i), "priya@example.com");
    await user.type(screen.getByLabelText(/phone/i), "+971564081489");
    await user.type(screen.getByLabelText(/website/i), "https://example.com");
    await user.type(screen.getByLabelText(/country/i), "UAE");
    await user.selectOptions(screen.getByLabelText(/service interest/i), "Branding");
    await user.selectOptions(screen.getByLabelText(/budget range/i), "To be discussed");
    await user.selectOptions(screen.getByLabelText(/timeline/i), "ASAP");
    await user.type(
      screen.getByLabelText(/project details/i),
      "We need a complete campaign strategy, landing page, and launch plan.",
    );
    await user.click(screen.getByLabelText(/i agree to be contacted/i));
    await user.click(screen.getByRole("button", { name: /request growth plan/i }));

    await waitFor(
      () => {
        expect(screen.getByText(/inquiry captured/i)).toBeInTheDocument();
      },
      { timeout: 1500 },
    );
  });
});
