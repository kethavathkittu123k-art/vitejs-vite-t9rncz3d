import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function AnimatedHearts() {
  const heartsRef = useRef([]);

  useEffect(() => {
    heartsRef.current.forEach((heart, i) => {
      gsap.fromTo(
        heart,
        { y: 400 },
        {
          y: -100,
          duration: 3 + Math.random() * 2,
          delay: i * 0.3,
          repeat: -1,
          ease: "power1.inOut",
        }
      );
    });
  }, []);

  return (
    <div style={{ position: "relative", width: "100vw", height: "100vh", background: "#ffe6f0" }}>
      {[...Array(8)].map((_, idx) => (
        <div
          ref={(el) => (heartsRef.current[idx] = el)}
          key={idx}
          style={{
            position: "absolute",
            left: `${10 + idx * 12}%`,
            fontSize: `${2 + Math.random() * 3}rem`,
            color: "#e75480",
          }}
        >
          ❤️
        </div>
      ))}
      <h1 style={{ position: "absolute", top: "40%", width: "100%", textAlign: "center" }}>Our Love Story</h1>
    </div>
  );
}
