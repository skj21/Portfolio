import React from "react";
import "./Skills.css";
import SkillBox from "./SkillBox";
import { skillsData } from "../../data/skillsData";


function Skills() {
  return (
    <div id="skills" className="skills-section">
      <h1 className="skills-title">SKILLS</h1>
      <div className="skills-line"></div>
      <p className="skills-subtitle">
        A collection of my technical skills and tools I use for development
      </p>

      <div className="skills-container">
        <div className="skills-grid-wrapper">
        {/* Frontend */}
        <div className="skills-category-box">
          <h3 className="skills-category">Frontend</h3>
          <div className="skills-grid">
            {skillsData.frontend.map((skill, index) => (
              <SkillBox key={index} logo={skill.logo} name={skill.name} />
            ))}
          </div>
        </div>

        {/* Backend */}
        <div className="skills-category-box">
          <h3 className="skills-category">Backend</h3>
          <div className="skills-grid">
            {skillsData.backend.map((skill, index) => (
              <SkillBox key={index} logo={skill.logo} name={skill.name} />
            ))}
          </div>
        </div>

        {/* Programming */}
        <div className="skills-category-box">
          <h3 className="skills-category">Programming</h3>
          <div className="skills-grid">
            {skillsData.programming.map((skill, index) => (
              <SkillBox key={index} logo={skill.logo} name={skill.name} />
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className="skills-category-box">
          <h3 className="skills-category">Tools & Deployment</h3>
          <div className="skills-grid">
            {skillsData.tools.map((skill, index) => (
              <SkillBox key={index} logo={skill.logo} name={skill.name} />
            ))}
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Skills;
