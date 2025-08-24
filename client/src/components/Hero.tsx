// src/components/Hero.tsx
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-24 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="bg-blue-500 absolute top-0 left-0 w-96 h-96 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-20 blur-3xl"></div>
        <div className="bg-indigo-600 absolute bottom-0 right-0 w-96 h-96 rounded-full translate-x-1/3 translate-y-1/2 opacity-20 blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-12 md:mb-0 animate-on-scroll opacity-0">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Experience <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">Seamless</span> Travel Solutions
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-lg">
              Your trusted partner for visa processing, passport services, tour packages, and more. Making your travel dreams a reality.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-4 rounded-xl font-medium hover:from-blue-700 hover:to-indigo-800 transition-all transform hover:scale-105 shadow-lg">
               <a href="#services">Explore Services</a>
              </button>
              <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-medium border-2 border-blue-600 transition-all hover:bg-blue-50">
                Contact Us
              </button>
            </div>
          </div>
          
          <div className="md:w-1/2 relative animate-on-scroll opacity-0">
            <div className="relative">
              <div className="absolute -top-6 -right-6 w-64 h-64 bg-blue-200 rounded-full opacity-50 blur-xl"></div>
              <div className="absolute -bottom-6 -left-6 w-64 h-64 bg-indigo-200 rounded-full opacity-50 blur-xl"></div>
              
              <div className="relative grid grid-cols-2 gap-4">
  <div
    className="bg-cover bg-center border-2  rounded-xl w-full h-64"
    style={{ backgroundImage: "url('https://imgs.search.brave.com/gj0L3rK8rI2DXoP3EqRQaz7NG0mgg5DQkbshkEhrLPI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTU3/OTE1MDQxL3Bob3Rv/L2FpcnBsYW5lLXRh/a2luZy1vZmYuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPVZ1/NUhIOXFXaWtSWFlw/bHhYdVJ3U1NNUTNU/QVhXTE1DU0VtNXVJ/bGdtZmc9')" }}
  />
  <div
    className="bg-cover bg-center border-2  rounded-xl w-full h-80 mt-8"
    style={{ backgroundImage: "url('https://imgs.search.brave.com/DTSeAK-em4Xiovzplt8dTye32MF829dCKO-CuRaPTX4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA0LzEyLzM4LzEx/LzM2MF9GXzQxMjM4/MTE5MV9aQ3FqYnZo/bmRQM0NxWmYwMElX/YXVqZTV2VnQ0cDQ5/RS5qcGc')" }}
  />
  <div
    className="bg-cover bg-center border-2  rounded-xl w-full h-80"
    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
  />
  <div
    className="bg-cover bg-center border-2  rounded-xl w-full h-64"
    style={{ backgroundImage: "url('https://imgs.search.brave.com/xwHGzBmkKVp85_Pe2NzWLYPz6OMn5AsvsciB6j2UrmA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZnVsdG9uY2xlcmsu/b3JnL0ltYWdlUmVw/b3NpdG9yeS9Eb2N1/bWVudD9kb2N1bWVu/dElkPTYwNA')" }}
  />
</div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;