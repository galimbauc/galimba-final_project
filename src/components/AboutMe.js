import React from 'react';

const AboutMe = () => {
  return (
    <section className="p-8 animate-fadeIn">
      {/* Name and Title on Top [cite: 54, 72] */}
      <div className="mb-8 border-b pb-6 text-center md:text-left">
        <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter">
          Uriel Galimba
        </h1>
        <p className="text-xl text-gray-500 font-medium mt-1">IT Student & Developer</p>
      </div>

      {/* Bio Information with proper spacing  */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">About Me</h2>
        
        <p className="text-lg text-gray-700 leading-relaxed max-w-3xl">
          I am a passionate IT Student and developer with a focus on building efficient, 
          user-friendly applications. I enjoy solving complex problems through clean 
          code and modern design tools like React and Tailwind CSS.
        </p>
        
        <p className="text-lg text-gray-700 leading-relaxed max-w-3xl">
          Currently, I am working on my skills in mobile and web development, focusing on 
          projects that improve accessibility and user experience. When I'm not coding, 
          I'm usually exploring the latest tech hardware or refining my design portfolio.
        </p>
      </div>
    </section>
  );
};

export default AboutMe;