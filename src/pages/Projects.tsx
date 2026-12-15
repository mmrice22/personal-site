import officeGif from "../assets/eeek.gif";

export default function Projects() {
  return (
    <>
      <div className="container">
        <section className="main">
          <h1>Recent Projects</h1>
          <div className="projects-container">
            <img src={officeGif} alt="Office Gif of Michael Grimacing" />
            <p>Personal projects coming soon &#x1F605;</p>
            <p>
              Until then, if you own a Ford &#x1F697;, navigate to the
              Subscriptions experience to see what I have helped build the last
              5 years &#x1FAE1;
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
