import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import ExperienceCard from "./ExperienceCard";

afterEach(() => {
  cleanup();
});

describe("ExperienceCard tests", () => {
  const defaultProps = {
    timeline: "June 2022 - Present",
    title: "Software Engineer",
    company: "Ford Motor Company",
    description: "Built scalable frontend features using React and TypeScript.",
    tech: ["React", "TypeScript", "Vitest"],
  };

  it("renders all text content properly", () => {
    render(<ExperienceCard {...defaultProps} />);

    expect(screen.getByText("June 2022 - Present")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Software Engineer", level: 2 }),
    ).toBeInTheDocument();
    expect(screen.getByText("Ford Motor Company")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Built scalable frontend features using React and TypeScript.",
      ),
    ).toBeInTheDocument();
  });

  it("renders all tech stack pills", () => {
    render(<ExperienceCard {...defaultProps} />);

    defaultProps.tech.forEach((skill) => {
      expect(
        screen.getByText(skill, { selector: ".tech-pill-item" }),
      ).toBeInTheDocument();
    });
  });

  it("sets the href and security attributes when href is provided", () => {
    const testUrl = "https://example.com";
    const { container } = render(
      <ExperienceCard {...defaultProps} href={testUrl} />,
    );

    const link = container.querySelector("a.exp-link");
    expect(link).toHaveAttribute("href", testUrl);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("does not set an href attribute when href is omitted", () => {
    const { container } = render(<ExperienceCard {...defaultProps} />);

    const link = container.querySelector("a.exp-link");
    expect(link).not.toHaveAttribute("href");
  });

  it("renders gracefully with an empty tech array", () => {
    const { container } = render(
      <ExperienceCard {...defaultProps} tech={[]} />,
    );

    const techPills = container.querySelectorAll(".tech-pill-item");
    expect(techPills).toHaveLength(0);
  });
});
