import "./ExperienceCard.css";

export default function ExperienceCard() {
  return (
    <>
      <div className="work-card">
        <span className="timeline">June 2022 - present</span>
        <h3>Software Engineer</h3>
        <p>
          Leads the development and delivery of multiple frontend features,
          ensuring scalable, high quality, and maintainable solutions for the
          Subscriptions platform
        </p>
        <div className="tech-pills">
          <span className="tech-pill-item">JavaScript</span>
          <span className="tech-pill-item">TypeScript</span>
          <span className="tech-pill-item">React</span>
          <span className="tech-pill-item">Nest.js</span>
        </div>
      </div>
    </>
  );
}
