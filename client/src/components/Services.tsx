// src/components/Services.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const services = [
  {
    id: "visa-stamping",
    title: "Visa Stamping",
    description: "Professional visa processing for all countries with high success rates.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    color: "from-blue-500 to-blue-600",
    hoverColor: "from-blue-600 to-blue-700",
    path: "/visa-stamping"
  },
  {
    id: "passport-services",
    title: "Passport Services",
    description: "Fast-track passport renewal, new applications, and document assistance.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    color: "from-indigo-500 to-indigo-600",
    hoverColor: "from-indigo-600 to-indigo-700",
    path: "/passport-services"
  },
  {
    id: "visiting-visa",
    title: "Visiting Visa",
    description: "Short-term visas for tourism, family visits, and business trips.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "from-teal-500 to-teal-600",
    hoverColor: "from-teal-600 to-teal-700",
    path: "/visiting-visa"
  },
  {
    id: "tour-packages",
    title: "Tour Packages",
    description: "Customized travel packages for destinations worldwide.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "from-emerald-500 to-emerald-600",
    hoverColor: "from-emerald-600 to-emerald-700",
    path: "/tour-packages"
  },
  {
    id: "vehicle-insurance",
    title: "Vehicle Insurance",
    description: "Comprehensive insurance plans for all vehicle types.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    color: "from-amber-500 to-amber-600",
    hoverColor: "from-amber-600 to-amber-700",
    path: "/vehicle-insurance"
  },
  {
    id: "health-insurance",
    title: "Health Insurance",
    description: "Medical coverage plans tailored to your needs.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    color: "from-rose-500 to-rose-600",
    hoverColor: "from-rose-600 to-rose-700",
    path: "/health-insurance"
  },
  {
    id: "gcc-medical-appointments",
    title: "GCC Medical Appointments",
    description: "Assistance with medical appointments in GCC countries.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    color: "from-violet-500 to-violet-600",
    hoverColor: "from-violet-600 to-violet-700",
    path: "/gcc-medical"
  },
  {
    id: "hajj-umra-packages",
    title: "Hajj & Umra Packages",
    description: "Spiritual journey packages with premium accommodations.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "from-purple-500 to-purple-600",
    hoverColor: "from-purple-600 to-purple-700",
    path: "/hajj-umra"
  },
  {
    id: "travel-insurance",
    title: "Travel Insurance",
    description: "Secure your trips with global travel protection and assistance.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M4 12l1.5-1.5M20 12l-1.5-1.5M12 4v16" />
      </svg>
    ),
    color: "from-cyan-500 to-cyan-600",
    hoverColor: "from-cyan-600 to-cyan-700",
    path: "/travel-insurance"
  },
  {
    id: "miscellaneous",
    title: "Miscellaneous",
    description: "Flexible coverage for special cases and unique insurance needs.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    ),
    color: "from-slate-500 to-slate-600",
    hoverColor: "from-slate-600 to-slate-700",
    path: "/miscellaneous"
  },
  {
    id: "rural",
    title: "Rural",
    description: "Insurance solutions tailored for rural and agricultural needs.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 20h16M4 12h16M4 4h16M4 8h16M4 16h16" />
      </svg>
    ),
    color: "from-green-500 to-green-600",
    hoverColor: "from-green-600 to-green-700",
    path: "/rural"
  },
  {
    id: "marine",
    title: "Marine",
    description: "Comprehensive marine and cargo protection for global trade.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 18l6-6 4 4 8-8" />
      </svg>
    ),
    color: "from-blue-400 to-blue-500",
    hoverColor: "from-blue-500 to-blue-600",
    path: "/marine"
  }
];


const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Floating decorative elements */}
      <motion.div 
        className="absolute top-10 left-10 w-80 h-80 bg-blue-100 rounded-full opacity-30 blur-3xl pointer-events-none"
        animate={{
          y: [0, -20, 0],
          x: [0, 20, 0]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div 
        className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-100 rounded-full opacity-30 blur-3xl pointer-events-none"
        animate={{
          y: [0, 20, 0],
          x: [0, -20, 0]
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="inline-block mb-6 overflow-hidden"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
            />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.8,
              delay: 0.2,
              type: 'spring',
              stiffness: 100
            }}
            className="text-4xl md:text-5xl font-bold mb-4 text-gray-900"
          >
            Premium Travel Solutions
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.8,
              delay: 0.4,
              type: 'spring',
              stiffness: 80
            }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Comprehensive services designed to make your travel experience seamless and unforgettable
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Link 
              key={service.id} 
              to={service.path}
              className="block"
            >
              <motion.div 
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6,
                  delay: index * 0.1,
                  type: 'spring',
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -10,
                  scale: 1.03,
                  transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.98 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl cursor-pointer"
              >
                {/* Animated gradient accent */}
                <motion.div 
                  className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.color}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: index * 0.1 + 0.4 }}
                  viewport={{ once: true }}
                />
                
                <div className="p-6 relative z-10">
                  <motion.div
                    className={`mb-6 w-16 h-16 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center text-white shadow-lg`}
                    whileHover={{
                      scale: 1.1,
                      background: `linear-gradient(to bottom right, ${service.hoverColor.replace('from-', '').replace('to-', '').replace(/-[0-9]+/, '-700').split(' ').join(', ')})`
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.2 }}
                      transition={{ duration: 0.3 }}
                    >
                      {service.icon}
                    </motion.div>
                  </motion.div>
                  
                  <motion.h3 
                    className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {service.title}
                  </motion.h3>
                  
                  <motion.p 
                    className="text-gray-600 mb-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.6 }}
                  >
                    {service.description}
                  </motion.p>
                  
                  <motion.div
                    className="flex items-center text-blue-600 font-medium group-hover:text-blue-700 transition-colors"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span>Learn more</span>
                    <motion.svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      className="h-5 w-5 ml-2" 
                      viewBox="0 0 20 20" 
                      fill="currentColor"
                      animate={{
                        x: [0, 5, 0]
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity
                      }}
                    >
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </motion.svg>
                  </motion.div>
                </div>
                
                {/* Hover effect */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 opacity-0 z-0"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.2 }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Floating dots background */}
                <div className="absolute inset-0 overflow-hidden opacity-10">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute bg-blue-500 rounded-full"
                      style={{
                        width: Math.random() * 10 + 5,
                        height: Math.random() * 10 + 5,
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, (Math.random() - 0.5) * 40],
                        x: [0, (Math.random() - 0.5) * 40],
                        opacity: [0.2, 0.8, 0.2]
                      }}
                      transition={{
                        duration: Math.random() * 10 + 10,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        delay: Math.random() * 5
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;