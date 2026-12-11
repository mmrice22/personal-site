import githubImg from "../assets/github.png";
import linkedInImg from "../assets/linkedin.png";
import "./SocialLinks.css";

export default function SocialLinks({}) {
  return (
    <div className="socials-container">
      <a
        href="https://github.com/mmrice22"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Github Profile"
      >
        <img src={githubImg} alt={"githubImage"} />
      </a>
      <a
        href="https://www.linkedin.com/in/melissa-rice22"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn Profile"
      >
        <img src={linkedInImg} alt={"linkedInImage"} />
      </a>
    </div>
  );
}
