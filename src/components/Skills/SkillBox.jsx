import React from "react";
import Tilt from "react-parallax-tilt";
import "./Skills.css";

function SkillBox({ logo, name }) {
  return (
    <Tilt>
      <div className="skill-box">
        <img src={logo} alt={name} />
        <span>{name}</span>
      </div>
    </Tilt>
  );
}

export default SkillBox;
