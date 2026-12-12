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
            description="Leads the development and delivery of multiple frontend features, ensuring scalable, high quality, and maintainable solutions for the Subscriptions platform"
            tech={["JavaScript", "TypeScript", "React", "Nest.js"]}
          />
        </section>
      </div>
    </>
  );
}
