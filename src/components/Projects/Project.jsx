import React from "react";
import "./Project.css";

function Projects() {
  return (
    <div id="project" className="projects-section">
      {/* Section Heading */}
      <h1 className="projects-title">PROJECTS</h1>
      <div className="projects-line"></div>
      <p className="projects-subtitle">
        A showcase of my work. (Coming soon 🚀)
      </p>

      {/* Projects Container */}
      <div className="projects-grid">
        {/* Empty placeholder cards */}
        <div className="project-card placeholder">
          <p>Project 1 (Coming Soon)</p>
        </div>
        <div className="project-card placeholder">
          <p>Project 2 (Coming Soon)</p>
        </div>
        <div className="project-card placeholder">
          <p>Project 3 (Coming Soon)</p>
        </div>
      </div>
    </div>
  );
}

export default Projects;
