// src/components/TourPackages.tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const packages = [
  {
    id: 1,
    name: "European Explorer",
    description: "Experience the romance of Paris, the art of Florence, and the Alpine beauty of Switzerland",
    highlights: ["Eiffel Tower", "Venice Canals", "Swiss Alps"],
    imageUrl: "https://imgs.search.brave.com/aMlgxZ3bK33fP8_vkx71gfRvZFOUAd0lPfdeU8XaOD4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQw/MzYxNzQyMy9waG90/by95b3VuZy13b21h/bi10b3VyaXN0LWlu/LXN1bi1oYXQtYW5k/LXdoaXRlLWRyZXNz/LXN0YW5kaW5nLWlu/LWZyb250LW9mLWVp/ZmZlbC10b3dlci1p/bi1wYXJpcy1hdC5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/NU00Q191QjFGN0hW/aExHMVo4MnluM3V0/aHFBVV9hckd2cEpp/Tk84OGJoZz0"
  },
  {
    id: 2,
    name: "Asian Adventure",
    description: "Discover vibrant cultures from Bangkok's temples to Singapore's modernity and Malaysia's rainforests",
    highlights: ["Thai Cuisine", "Petronas Towers", "Gardens by the Bay"],
    imageUrl: "https://images.unsplash.com/photo-1531058020387-3be344556be6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 3,
    name: "Luxury Maldives",
    description: "Pristine white sands and crystal waters in exclusive overwater villas with private butlers",
    highlights: ["Coral Reefs", "Spa Retreats", "Sunset Cruises"],
    imageUrl: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 4,
    name: "Cultural Egypt",
    description: "Walk among ancient pyramids, cruise the Nile, and explore millennia-old temples",
    highlights: ["Great Pyramid", "Valley of Kings", "Abu Simbel"],
    imageUrl: "https://images.unsplash.com/photo-1545579133-99bb5ab189bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 5,
    name: "Premium Hajj Package",
    description: "Spiritual journey with 5-star accommodations near Haram and VIP guidance services",
    highlights: ["Zamzam Water", "Mount Arafat", "Kaaba"],
    imageUrl: "https://imgs.search.brave.com/P90uwz3qeAihL3kjBTYWPeGr0cHylmddcHQon92YZqM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTM1/ODMxMjY3MC9waG90/by9ob2x5LW1vc3F1/ZS1vZi1tYWtrYWgu/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PXozcDFVRVV3WThq/eV90VjRUSmZVcWto/THJZUUkybjZQek5l/UFY1ZEMwMkE9"
  },
  {
    id: 6,
    name: "Umra Comfort",
    description: "Sacred pilgrimage with deluxe stays and guided ziyarat to historical Islamic sites",
    highlights: ["Masjid al-Haram", "Prophet's Mosque", "Mount Uhud"],
    imageUrl: "https://imgs.search.brave.com/AY1uOaiXi-GbBvH9ZzVNFNBZs45Uo4DGURgRR3V3nq0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNDU4/MTEwODMzL3Bob3Rv/L211c2xpbS1waWxn/cmltcy1tZWRpbmEt/c2F1ZGktYXJhYmlh/LmpwZz9zPTYxMng2/MTImdz0wJms9MjAm/Yz1hMlQyS3J5UmFf/c0ZzWG54Zml3eXBt/R1NoUzVSczh2Vjdl/cDJhSzBWN1dzPQ"
  },
  {
    id: 7,
    name: "American Dream",
    description: "Coast-to-coast adventure from NYC skyscrapers to Grand Canyon and California beaches",
    highlights: ["Statue of Liberty", "Grand Canyon", "Golden Gate"],
    imageUrl: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 8,
    name: "Safari Kenya",
    description: "Witness the Great Migration in Masai Mara and relax on pristine Indian Ocean beaches",
    highlights: ["Big Five", "Maasai Culture", "Diani Beach"],
    imageUrl: "https://images.unsplash.com/photo-1614531341773-3bff8b7cb3fc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
  }
];

const TourPackages: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  const filteredPackages =
  activeTab === 'all'
    ? packages
    : activeTab === 'hajj'
    ? packages.filter(pkg =>
        pkg.name.toLowerCase().includes('hajj') ||
        pkg.name.toLowerCase().includes('umra')
      )
    : packages.filter(pkg =>
        !pkg.name.toLowerCase().includes('hajj') &&
        !pkg.name.toLowerCase().includes('umra')
      );

  return (
    <section id="packages" className="py-24 bg-gradient-to-br from-white to-blue-300 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-blue-500 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-indigo-500 blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-4"
          >
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-indigo-400 mx-auto rounded-full"></div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-4 text-gray-900"
          >
            World-Class Travel Experiences
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Discover our meticulously crafted journeys to the world's most extraordinary destinations
          </motion.p>
        </div>
        
        <motion.div 
          className="flex justify-center mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="inline-flex flex-wrap justify-center gap-2 bg-gray-800 backdrop-blur-sm bg-opacity-30 rounded-xl p-1 shadow-xl border border-gray-700">
            <button 
              className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center ${
                activeTab === 'all' 
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-700'
              }`}
              onClick={() => setActiveTab('all')}
            >
              <span className="mr-2">🌎</span> Global Journeys
            </button>
            <button 
              className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center ${
                activeTab === 'hajj' 
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-700'
              }`}
              onClick={() => setActiveTab('hajj')}
            >
              <span className="mr-2">🕋</span> Hajj & Umra
            </button>
            <button 
              className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center ${
                activeTab === 'vacation' 
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-700'
              }`}
              onClick={() => setActiveTab('vacation')}
            >
              <span className="mr-2">🏖️</span> Luxury Escapes
            </button>
          </div>
        </motion.div>
        
        <AnimatePresence mode="wait">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            key={activeTab}
          >
            {filteredPackages.map((pkg) => (
              <motion.div 
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10"></div>
                
                <div className="relative h-80 overflow-hidden">
                  <motion.img 
                    src={pkg.imageUrl}
                    alt={pkg.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                
                <div className="absolute inset-0 z-20 flex flex-col justify-between p-6">
                  <div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                        {pkg.name}
                      </h3>
                    </motion.div>
                    
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-gray-300 mb-4 text-sm"
                    >
                      {pkg.description}
                    </motion.p>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="flex flex-wrap gap-2 mb-4"
                    >
                      {pkg.highlights?.map((highlight, idx) => (
                        <span 
                          key={idx}
                          className="bg-blue-500/20 text-blue-200 text-xs px-3 py-1 rounded-full backdrop-blur-sm"
                        >
                          {highlight}
                        </span>
                      ))}
                    </motion.div>
                  </div>
                  
                  {/* <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <button className="w-full flex items-center justify-between bg-gradient-to-r from-blue-600/80 to-indigo-700/80 text-white py-3 px-5 rounded-lg font-medium group-hover:from-blue-600 group-hover:to-indigo-700 transition-all backdrop-blur-sm">
                      <span>Explore Journey</span>
                      <motion.span 
                        className="ml-2"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        →
                      </motion.span>
                    </button>
                  </motion.div> */}
                </div>
                
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-16 h-16">
                  <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-blue-600 to-indigo-700 rounded-bl-2xl"></div>
                  <div className="absolute top-0 right-0 w-4 h-4 bg-white rounded-bl-full"></div>
                </div>
                
                {/* Rating badge */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  4.8
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
        
        {/* <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-full font-medium text-lg shadow-xl hover:from-blue-700 hover:to-indigo-800 transition-all group">
            <span className="mr-3">Explore All Destinations</span>
            <motion.span
              animate={{ x: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.span>
          </button>
        </motion.div> */}
      </div>
    </section>
  );
};

export default TourPackages;