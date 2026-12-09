import profileImage from "../assets/me.jpg";

function Home() {
  return (
    <div className="container">
      <section className="main">
        <img
          src={profileImage}
          className="base"
          width="170"
          height="179"
          alt="Melissa"
        />
        <h1>Melissa Rice</h1>
        <h2>Frontend Engineer</h2>
        <p>
          I'm a professional software engineer with 5+ years of experience
          delivering exceptional digital features at Ford Motor Company.
        </p>
      </section>
    </div>
  );
}

export default Home;
