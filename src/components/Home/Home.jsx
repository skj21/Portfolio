import React from "react";
import "./Home.css";
import man from "../../assets/Images/man.png"
import { Typewriter } from "react-simple-typewriter";
function Home() {

  const openResume = () => {
  window.open("/resume.pdf", "_blank");
};

  return (<div id="home">
  <div className="lefthome">
  <div className="homedetails">
    <div className="line1">I'M</div>
    <div className="line2">SHASHANK JHA</div>
    <div className="line3">
      <Typewriter 
      words={[
        "WEB DEVELOPER", "FRONTEND DEVELOPER",   "BACKEND DEVELOPER",]}
       loop={0} 
              cursor
              cursorStyle="_"
              typeSpeed={100}
              deleteSpeed={50}
              delaySpeed={1000}
      />
    </div>
    <button className="resume-btn" onClick={openResume}>Resume</button>
  </div>
  
  </div>
  <div className="righthome">
  <img src={man}></img>
  
  </div>
  
  </div>
  );

}

export default Home;
