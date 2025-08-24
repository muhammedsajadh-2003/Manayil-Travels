// src/pages/Home.tsx
import React, { useEffect } from 'react';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import TourPackages from '@/components/TourPackages';
import Stats from '@/components/Stats';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Home = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fadeInUp');
          entry.target.classList.remove('opacity-0');
        }
      });
    }, { threshold: 0.1 });

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((el) => observer.observe(el));

    return () => {
      animatedElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      <Hero />
      <Services />
      <TourPackages />
      <Stats />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
