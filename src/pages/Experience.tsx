import ExperienceCard from "../components/ExperienceCard";

export default function Experience() {
  return (
    <>
      <div className="container">
        <section className="main">
          <h1>Experience</h1>
          <ExperienceCard
            timeline="June 2022 - present"
            title="Software Engineer at Ford Motor Company"
            description="Leads the development and delivery of multiple frontend features, ensuring scalable, high quality, and maintainable solutions for the Subscriptions platform."
            tech={[
              "JavaScript",
              "TypeScript",
              "React",
              "Nest.js",
              "Storybook",
              "Jest",
              "Playwright",
            ]}
          />
          <ExperienceCard
            timeline="June 2021 - June 2022"
            title="Associate Technical Consultant at Perficient"
            description="Focused on building, configuring, and testing technical solutions for multiple clients under senior guidance. Collaborated with another technical consultant, delivering custom logic within a WordPress site 6 months ahead of schedule."
            tech={["JavaScript", "React", "AEM", "WordPress", "PHP"]}
          />
        </section>
      </div>
    </>
  );
}
