import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import Button from "./Button";

afterEach(() => {
  cleanup();
});

describe("Button component tests", () => {
  it('renders the button text and has type="button"', () => {
    render(<Button text="Click Me" variant="primary" />);

    const button = screen.getByRole("button", { name: /click me/i });

    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("type", "button");
  });

  it("applies the base and variant CSS classes", () => {
    render(<Button text="Learn More" variant="secondary" />);

    const button = screen.getByRole("button", { name: /learn more/i });

    expect(button).toHaveClass("btn", "btn--secondary");
  });

  it("calls the onClick handler when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button text="Submit" variant="primary" onClick={handleClick} />);

    const button = screen.getByRole("button", { name: /submit/i });
    await user.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not throw an error when clicked without an onClick prop", async () => {
    const user = userEvent.setup();

    render(<Button text="Static Button" variant="ghost" />);

    const button = screen.getByRole("button", { name: /static button/i });
    await user.click(button);

    expect(button).toBeInTheDocument();
  });
});
