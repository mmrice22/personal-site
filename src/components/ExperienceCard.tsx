import "./ExperienceCard.css";

type ExperinceCardProps = {
  timeline: string;
  title: string;
  description: string;
  tech: string[];
  href?: string;
};

export default function ExperienceCard({
  timeline,
  title,
  description,
  tech,
  href,
}: ExperinceCardProps) {
  return (
    <>
      <div className="work-container">
        <a
          className="exp-link"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="work-card">
            <span className="timeline">{timeline}</span>
            <h3>{title}</h3>
            <p className="exp-desc">{description}</p>
            <div className="tech-pills">
              {tech.map((skill) => {
                return (
                  <span key={skill} className="tech-pill-item">
                    {skill}
                  </span>
                );
              })}
            </div>
          </div>
        </a>
      </div>
    </>
  );
}
