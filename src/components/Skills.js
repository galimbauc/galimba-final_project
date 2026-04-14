import React from 'react';

const Skills = () => {
  const skills = ["React JS", "JavaScript", "Tailwind CSS", "UI Design", "Figma", "Digital Editing"];
  
  return (
    <section className="p-8 animate-fadeIn">
      <div className="mb-8 border-b pb-6 text-center md:text-left">
        <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter">
          Skills
        </h1>
        <p className="text-xl text-gray-500 font-medium mt-1">Technical Expertise</p>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">Tools & Technologies</h2>
        <div className="flex flex-wrap gap-4 mt-4">
          {skills.map((skill) => (
            <span 
              key={skill} 
              className="bg-gray-800 text-white px-6 py-3 rounded-xl text-lg font-bold shadow-md hover:scale-105 transition-transform"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;