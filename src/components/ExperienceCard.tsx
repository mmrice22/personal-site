import "./ExperienceCard.css";

type ExperinceCardProps = {
  timeline: string;
  title: string;
  description: string;
  tech: string[];
};

export default function ExperienceCard({
  timeline,
  title,
  description,
  tech,
}: ExperinceCardProps) {
  return (
    <>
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
    </>
  );
}
