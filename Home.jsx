import React from 'react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-red from-blue-600 to-blue-400 flex flex-col items-center justify-center text-black px-6">
      <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl shadow-xl px-8 py-4 mb-10">
        <h1 className="text-4xl font-extrabold tracking-wide">Home</h1>
      </div>
      <div className="max-w-2xl text-center">
        <h2 className="text-3xl font-bold mb-4">
          Welcome to Your Website 
        </h2>
        <div className="flex gap-4 justify-center">
          <button className="bg-white text-blue-600 font-semibold px-6 py-2 rounded-xl shadow-md hover:bg-blue-100 transition">
            Get Started
          </button>
          <button className="bg-blue-900/40 border border-white/40 font-semibold px-6 py-2 rounded-xl shadow-md hover:bg-blue-900/60 transition">
            Learn More
          </button>
        </div>
      </div>

    </div>
  );
};

export default Home;