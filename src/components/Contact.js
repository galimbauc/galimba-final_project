import React, { useState } from 'react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    /* Added massive padding (p-24) to keep content away from the thick sphere border */
    <section className="p-24 min-h-[600px] flex flex-col justify-center animate-fadeIn">
      <div className="text-center mb-10">
        <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter">
          Contact Me
        </h1>
        <p className="text-xl text-gray-500 font-medium mt-1">Let's Get In Touch</p>
      </div>
      
      <div className="max-w-xl mx-auto w-full space-y-8">
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 flex items-center gap-4">
            <span className="text-2xl">📧</span>
            <p className="text-gray-800 font-bold">urielgalimba31@gmail.com</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 flex items-center gap-4">
            <span className="text-2xl">📞</span>
            <p className="text-gray-800 font-bold">09616166883</p>
          </div>
        </div>

        {/* Form */}
        {submitted ? (
          <div className="bg-green-100 text-green-800 p-6 rounded-2xl font-bold text-center border-2 border-green-200">
            Message Sent!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            <input 
              type="text" 
              placeholder="Name" 
              className="border-2 border-gray-200 p-4 rounded-xl outline-none focus:border-gray-800 transition-all" 
              required 
            />
            <textarea 
              placeholder="Message" 
              rows="3"
              className="border-2 border-gray-200 p-4 rounded-xl outline-none focus:border-gray-800 transition-all" 
              required 
            ></textarea>
            <button className="bg-gray-800 text-white font-black py-4 rounded-xl hover:bg-black transition-all shadow-xl uppercase tracking-widest">
              Send Message
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Contact;