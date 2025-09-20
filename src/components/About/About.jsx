import React from "react";
import "./About.css";
function About() {
  return (<div id="about">
    <h2 className="about-title">About Me <span className="about-emoji">👨‍💻</span></h2>
      <p className="about-text">
        👋 Hi! I’m a student exploring the <b>MERN stack</b> (MongoDB, Express.js, React, Node.js)  
        and learning how to bring ideas to life through code. 💻 I enjoy creating simple yet useful  
        web apps and making them look good on any screen. 🎨  
        <br /> <br />
        I’m also experimenting with tools like <b>GitHub</b> for collaboration, <b>Vercel</b> for hosting 🚀,  
        and <b>Gemini AI</b> 🤖 to add smart features. 🌱 Still learning every day, but excited to grow  
        and build projects that make a difference! ✨
      </p>
  </div>

  );
}

export default About;
