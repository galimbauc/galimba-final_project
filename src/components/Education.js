import React from 'react';

const Education = () => {
  return (
    <section className="p-8 animate-fadeIn">
      <div className="mb-8 border-b pb-6 text-center md:text-left">
        <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter">
          Education
        </h1>
        <p className="text-xl text-gray-500 font-medium mt-1">Academic Background</p>
      </div>

      <div className="space-y-6">
        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-800">Bachelor of Science in Information Technology</h3>
          <p className="text-lg text-gray-600 font-semibold mt-1">Current University | 2022 - Present</p>
          <p className="text-gray-700 mt-3 leading-relaxed">
            Focusing on software development, digital design tools, and system management.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Education;