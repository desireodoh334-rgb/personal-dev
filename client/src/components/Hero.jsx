import profileImage from "../assets/images/profile.jpeg";
import { Typewriter } from "react-simple-typewriter";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-text">

        <h3 className="hello">
  👋 Hello, I'm
</h3>

        <h1 className="hero-name">Cassandra</h1>

        <h2 className="typing">
          <Typewriter
            words={[
              "⚛ React Developer",
              "🟢 Node.js Backend Developer",
              "🌐 WordPress Expert",
              "💻 Full Stack Developer",
            ]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={90}
            deleteSpeed={60}
            delaySpeed={1800}
          />
        </h2>

        <p className="hero-description">
          Turning ideas into beautiful digital experiences with modern,
          responsive and high-performing websites.
        </p>

        <div className="hero-buttons">
  <a href="#contact" className="hero-btn">
    Hire Me
  </a>

  <a href="#projects" className="hero-btn secondary">
    View My Work
  </a>
</div>

      </div>

      <div className="hero-image">
        <img src={profileImage} alt="Cassandra" />
      </div>

    </section>
  );
}

export default Hero;