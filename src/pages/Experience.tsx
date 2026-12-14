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
            description="Leads the development and delivery of reusable front-end components in React for maximum performance across web browsers and an iOS/Android webview within the FordPass app for the Subscriptions platform team. Stepped in as acting Technical Program Manager (TPM) during leadership absences, driving cross functional alignment and keeping key deliverables on schedule. "
            tech={[
              "JavaScript",
              "TypeScript",
              "React",
              "Nest.js",
              "Storybook",
              "Jest",
              "Playwright",
            ]}
            href="https://www.ford.com/"
          />
          <ExperienceCard
            timeline="June 2021 - June 2022"
            title="Associate Technical Consultant at Perficient"
            description="Focused on building, configuring, and testing technical solutions for multiple clients under senior guidance. Collaborated with another technical consultant, delivering custom logic within a WordPress site 6 months ahead of schedule."
            tech={["JavaScript", "React", "AEM", "WordPress", "PHP"]}
            href="https://www.perficient.com/"
          />
          <ExperienceCard
            timeline="February 2019 - January 2020"
            title="Co-Founder at Maple Medical Marketing"
            description="Responsible for analyzing, reviewing and implementing WordPress sites that were optimized to be picked up by search engines for various veterinary clinics in the metro Detroit area."
            tech={["WordPress", "PHP"]}
          />
        </section>
      </div>
    </>
  );
}
