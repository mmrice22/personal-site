import profileImage from "../assets/me.jpg";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import SocialLinks from "../components/SocialLinks";

function Home() {
  const navigate = useNavigate();

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Melissa_Rice_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.removeChild(link);
  };

  return (
    <div className="container">
      <section className="main home">
        <div className="hero-image">
          <img
            src={profileImage}
            className="base"
            width="170"
            height="179"
            alt="Melissa"
          />
        </div>
        <div className="home-content">
          <div className="main-text">
            <span className="greeting">Hi there &#x1F44B; I'm</span>
            <h1>Melissa Rice</h1>
            <h2>Frontend Engineer</h2>
            <p>
              I'm a professional software engineer with 5+ years of experience
              delivering exceptional digital features at Ford Motor Company.
            </p>
          </div>
          <div className="btn-container">
            <Button
              text={"Download Resume"}
              variant={"primary"}
              onClick={handleDownload}
            ></Button>
            <Button
              text={"Experience"}
              variant={"secondary"}
              onClick={() => {
                navigate("/experience");
              }}
            ></Button>
          </div>
        </div>
      </section>
      <section className="socials">
        <div className="socials-container">
          <SocialLinks />
        </div>
      </section>

      <section className="about-section">
        <h2>Available for hire! &#x1F440;</h2>
        <p className="mb-1">
          After delivering pixel-perfect user interfaces that have helped bring
          in $1.6 million &#x1F4B8; in revenue on the Subscriptions platform
          this year, I'm looking for my next challenge! I take pride in creating
          clean, scalable code while having the determination and grit to
          troubleshoot the most obscure bugs.
        </p>
        <p className="mb-1">
          Although my title is a software engineer, my superb leadership and
          interpersonal skills often would lead to me stepping in as Technical
          Program Manager when necessary, ensuring cross-functional alignment
          and keeping key deliverables on track. With me, you get the best of
          both worlds &#x2728;
        </p>
      </section>
    </div>
  );
}

export default Home;
