import React, { useEffect, useRef } from "react";
import "./Planet.css";

import mercury from "../../assets/Images/mercury.png";
import venus from "../../assets/Images/venus.png";
import earth from "../../assets/Images/earth.png";
import mars from "../../assets/Images/mars.png";
import jupiter from "../../assets/Images/jupiter.png";
import saturn from "../../assets/Images/saturna.png";
import uranus from "../../assets/Images/urans.png";
import neptune from "../../assets/Images/neptune.png";

function Planet() {
  const planetsRef = {
    mercury: useRef(),
    venus: useRef(),
    earth: useRef(),
    mars: useRef(),
    jupiter: useRef(),
    saturn: useRef(),
    uranus: useRef(),
    neptune: useRef(),
  };

  useEffect(() => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    const planets = [
  { ref: planetsRef.mercury, radiusX: 100, radiusY: 60, angle: 0, speed: 0.015 }, // fast but smooth
  { ref: planetsRef.venus, radiusX: 150, radiusY: 90, angle: 0, speed: 0.012 },
  { ref: planetsRef.earth, radiusX: 200, radiusY: 120, angle: 0, speed: 0.009 },
  { ref: planetsRef.mars, radiusX: 250, radiusY: 150, angle: 0, speed: 0.007 },
  { ref: planetsRef.jupiter, radiusX: 300, radiusY: 180, angle: 0, speed: 0.005 },
  { ref: planetsRef.saturn, radiusX: 350, radiusY: 210, angle: 0, speed: 0.004 },
  { ref: planetsRef.uranus, radiusX: 400, radiusY: 240, angle: 0, speed: 0.003 },
  { ref: planetsRef.neptune, radiusX: 450, radiusY: 270, angle: 0, speed: 0.0025 },
];


    const animate = () => {
  planets.forEach((planet) => {
    const x = planet.radiusX * Math.cos(planet.angle) - 25; // 25 = half planet size
    const y = planet.radiusY * Math.sin(planet.angle) - 25;

    if (planet.ref.current) {
      // Use transform instead of left/top
      planet.ref.current.style.transform = `translate(${centerX + x}px, ${centerY + y}px)`;
    }

    planet.angle += planet.speed;
  });

  requestAnimationFrame(animate);
};


    animate();
  }, []);

  return (
    <div className="space-background">

      <div className="sun"></div>


      <img ref={planetsRef.mercury} src={mercury} alt="Mercury" className="planet-img" />
      <img ref={planetsRef.venus} src={venus} alt="Venus" className="planet-img" />
      <img ref={planetsRef.earth} src={earth} alt="Earth" className="planet-img" />
      <img ref={planetsRef.mars} src={mars} alt="Mars" className="planet-img" />
      <img ref={planetsRef.jupiter} src={jupiter} alt="Jupiter" className="planet-img" />
      <img ref={planetsRef.saturn} src={saturn} alt="Saturn" className="planet-img" />
      <img ref={planetsRef.uranus} src={uranus} alt="Uranus" className="planet-img" />
      <img ref={planetsRef.neptune} src={neptune} alt="Neptune" className="planet-img" />
    </div>
  );
}

export default Planet;
