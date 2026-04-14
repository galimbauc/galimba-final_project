import React, { useState } from 'react';
import './index.css';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const [activeTab, setActiveTab] = useState('AboutMe');

  // Logic for progressive color, thickness, and texture
  const borderStyles = {
    AboutMe: 'border-gray-200 border-8 border-solid rounded-2xl', 
    Education: 'border-gray-300 border-[12px] border-dashed rounded-3xl',
    Experience: 'border-gray-400 border-[16px] border-dotted rounded-[3rem]',
    Skills: 'border-gray-500 border-[20px] border-double rounded-none',
    Contact: 'border-gray-700 border-[24px] border-solid rounded-full' 
  };

  return (
    <div className="bg-gray-200 min-h-screen font-sans text-gray-900 transition-colors duration-500">
      <header className="bg-gray-800 text-white py-16 text-center shadow-xl">
        <h1 className="text-5xl font-extrabold uppercase tracking-widest">My Portfolio</h1>
        <p className="text-xl mt-4 text-gray-400 font-light">IT Student & Developer</p>
      </header>

      <nav className="flex justify-center gap-4 -mt-8 mb-8">
        {['AboutMe', 'Education', 'Experience', 'Skills', 'Contact'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 rounded-full font-bold shadow-lg transition-all duration-300 ${
              activeTab === tab 
              ? 'bg-gray-700 text-white scale-110' 
              : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            {tab.replace(/([A-Z])/g, ' $1').trim()}
          </button>
        ))}
      </nav>

      {/* Main container with dynamic thickness, color, and shape */}
      <main className={`max-w-4xl mx-auto bg-white mb-20 shadow-2xl overflow-hidden min-h-[400px] transition-all duration-700 ease-in-out ${borderStyles[activeTab]}`}>
        <div className="p-4">
          {activeTab === 'AboutMe' && <AboutMe />}
          {activeTab === 'Education' && <Education />}
          {activeTab === 'Experience' && <Experience />}
          {activeTab === 'Skills' && <Skills />}
          {activeTab === 'Contact' && <Contact />}
        </div>
      </main>

      <footer className="text-center py-10 text-gray-500 border-t border-gray-300">
        &copy; 2026 Galimba Portfolio
      </footer>
    </div>
  );
}

export default App;