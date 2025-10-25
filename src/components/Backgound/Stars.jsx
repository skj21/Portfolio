import React, { useEffect, useState } from "react";
import "./Stars.css";

function Stars() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const starCount = 70;
    const generatedStars = Array.from({ length: starCount }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 2 + 1,
      speed: Math.random() * 0.5 + 0.1,
      shooting: false,                // normal star initially
      angle: 45,                      // diagonal angle for shooting stars
      length: Math.random() * 100 + 50, // tail length
      duration: Math.random() * 2 + 2,  // duration for shooting star
    }));
    setStars(generatedStars);
  }, []);

  useEffect(() => {
    let animationFrame;
    const moveStars = () => {
      setStars((prev) =>
        prev.map((star) => {
          let newX = star.x;
          let newY = star.y;

          // Randomly turn falling star into shooting star
          if (!star.shooting && Math.random() < 0.0005) {
            return {
              ...star,
              shooting: true,
              speed: Math.random() * 1 + 0.5,         // slower, visible
              angle: Math.random() * 30 + 30,       // diagonal
              lifetime: Math.random() * 30 + 20, // frames it will exist
              length: Math.random() * 80 + 40,     // tail length
              duration: Math.random() * 2 + 2,      // animation duration
            };
          }

          // Move shooting stars diagonally
          if (star.shooting) {
            const rad = (star.angle * Math.PI) / 180;
            newX += Math.cos(rad) * star.speed;
            newY += Math.sin(rad) * star.speed;
          
            star.lifetime -= 1;
  if (star.lifetime <= 0) {
    return {
      ...star,
      x: Math.random() * window.innerWidth,
      y: 0,
      speed: Math.random() * 0.5 + 0.1,
      shooting: false,
      angle: 45,
          } 
            };
          }

          return { ...star, x: newX, y: newY };
        })
      );

      animationFrame = requestAnimationFrame(moveStars);
    };
    moveStars();
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <div className="stars-background">
      {stars.map((star, i) => (
        <div
          key={i}
          className={star.shooting ? "shooting-star" : "star"}
          style={{
            left: star.x,
            top: star.y,
            width: star.shooting ? 2 : star.size,      // thin streak for shooting
            height: star.shooting ? star.length : star.size, // tail for shooting
            transform: star.shooting ? `rotate(${star.angle}deg)` : undefined,
          }}
        />
      ))}
    </div>
  );
}

export default Stars;
