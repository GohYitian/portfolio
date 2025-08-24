import React from "react";
import { skillsets } from "../../Data/data";
import "./style.css";

function Skill({ source, alt, title }) {
  return <img src={source} alt={alt} title={title} />;
}

function Skillsets() {
  return (
    <div className="skills">
      <h3>I have experience with these technologies</h3>
      <div className="skillsGrid">
        {skillsets.map((skill, index) => (
          <Skill
            key={index}
            source={skill.source}
            alt={skill.alt}
            title={skill.title}
          />
        ))}
      </div>
    </div>
  );
}

export default Skillsets;
