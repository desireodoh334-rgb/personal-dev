import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="section-title">
  <span>My Work</span>
  <h2>Featured Projects</h2>
</div>
      <div className="projects-container">

        <div className="project-card">
          <div className="project-content">
            <h3>Dessy Group Website</h3>

            <p>
              A modern business website built with React and responsive design.
            </p>
            <div className="tech-stack">
  <span>⚛ React</span>
  <span>🎨 CSS</span>
  <span>📱 Responsive</span>
</div>

            <div className="project-buttons">

              <a
  href="https://dessygroup.netlify.app/"
  target="_blank"
  rel="noopener noreferrer"
  className="project-btn"
>
  Visit Website
</a>

            </div>
          </div>
        </div>

        <div className="project-card">
          <div className="project-content">
            <h3>Cassie Portfolio</h3>

            <p>
              Personal portfolio showcasing my frontend and backend projects.
            </p>
            <div className="tech-stack">
  <span>⚛ React</span>
  <span>🟢 Node.js</span>
  <span>🍃 MongoDB</span>
</div>

            <div className="project-buttons">

              <a
  href="https://cassiecodes.netlify.app"
  target="_blank"
  rel="noopener noreferrer"
  className="project-btn"
>
  Visit Website
</a>

            </div>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Projects;