import React, { useEffect, useState } from 'react';
import './HeroSection.css';

const HeroSection = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = "Hi !!! I'm Vignesh S Full Stack Developer/QA Engineer";

  useEffect(() => {
    let index = 0;
    let typingForward = true;

    const interval = setInterval(() => {
      if (typingForward) {
        setDisplayText(fullText.substring(0, index + 1));
        index++;
        if (index === fullText.length) {
          typingForward = false;
          setTimeout(() => {}, 1000); // pause before deleting
        }
      } else {
        setDisplayText(fullText.substring(0, index - 1));
        index--;
        if (index === 0) {
          typingForward = true;
        }
      }
    }, 100); // typing speed

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="hero-container">
      {/* Left Side Image */}
      <div className="left">
        <img 
          src="/mypic.jpeg" 
          alt="Profile" 
        />
      </div>

      {/* Right Side Typewriter Text */}
      <div className="right">
        <h1>{displayText}</h1>
      </div>
    </section>
  );
};

export default HeroSection;
