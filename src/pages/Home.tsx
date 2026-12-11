import profileImage from "../assets/me.jpg";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import SocialLinks from "../components/SocialLinks";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <section className="main">
        <div className="hero-image">
          <img
            src={profileImage}
            className="base"
            width="170"
            height="179"
            alt="Melissa"
          />
        </div>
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
            onClick={() => {
              console.log("Clicked");
            }}
          ></Button>
          <Button
            text={"Experience"}
            variant={"secondary"}
            onClick={() => {
              navigate("/experience");
            }}
          ></Button>
        </div>
      </section>
      <section className="socials">
        <div className="socials-container">
          <SocialLinks />
        </div>
      </section>
    </div>
  );
}

export default Home;
