// src/components/Stats.tsx
import React from 'react';
import CountUp from 'react-countup';

const stats = [
  { value: 25, label: 'Years Experience', suffix: '+' },
  { value: 120, label: 'Countries Covered', suffix: '+' },
  { value: 15000, label: 'Happy Clients', suffix: '+' },
  { value: 98, label: 'Success Rate', suffix: '%' }
];

const Stats: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="text-center animate-on-scroll opacity-0"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">
                <CountUp end={stat.value} duration={3} suffix={stat.suffix} />
              </div>
              <p className="text-xl">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;