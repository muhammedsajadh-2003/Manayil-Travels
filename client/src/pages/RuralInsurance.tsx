// src/pages/RuralInsurance.tsx
import { motion } from "framer-motion";

export default function RuralInsurance() {
  // Insurance types without icons
  const ruralInsuranceTypes = [
    "Animal Driven Cart Insurance",
    "Brakish Water Prawn Insurance",
    "Camel Insurance",
    "Cattle Insurance",
    "Dog Insurance",
    "Elephant Insurance",
    "Farmers Package Insurance",
    "Floriculture Insurance",
    "Gobar Gas Insurance",
    "Group Gramin Insurance",
    "Group Janta Insurance",
    "Honeybee Insurance",
    "Horse Donkey Pony Mule Insurance",
    "Horticulture / Plantation Insurance",
    "Hut Insurance",
    "Inland Fish Insurance",
    "Kisan Credit Card Yojana",
    "Lift Irrigation Insurance",
    "Master Policy",
    "MIP11-Animal Driven Sukshma Bima",
    "MIP12 - Lift Irrigation Bima",
    "MIP18-Poultry Sukshma Bima Policy",
    "MIP20-INLAND FISH SUKSHMA BIMA",
    "MIP4-HorsDonkPoN Sukshma Bima",
    "New India Shrimp/Prawn Insurance",
    "Pedal Cycle Insurance",
    "Personal Gramin Insurance",
    "Personal Janta Insurance",
    "Pig Insurance",
    "Poultry Insurance",
    "Pump Set Insurance",
    "Pump Set Insurance (Group)",
    "Rabbit Insurance Scheme",
    "Raj Rajeshwari Mahila Kalyan Yojana",
    "SARAL SAMPURNA KISAN BIMA POLICY",
    "Sheep and Goat Insurance",
    "Sheep and Goat Sukshma Bima",
    "Zoo And Circus Animal Insurance Scheme"
  ];

  const features = [
    {
      title: "Affordable Premiums",
      description: "Tailored plans with premiums designed for rural incomes"
    },
    {
      title: "Comprehensive Coverage",
      description: "Protection against natural calamities, accidents, and more"
    },
    {
      title: "Simple Documentation",
      description: "Minimal paperwork with easy claim process"
    },
    {
      title: "Government Subsidies",
      description: "Access to subsidized schemes for farmers and rural communities"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('/images/rural-hero.jpg')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-emerald-900/80" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center text-white px-4 max-w-4xl"
        >
          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Rural & Agricultural Insurance
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 opacity-95 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Protecting India's backbone - farmers, livestock, and rural livelihoods
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <button className="mt-4 px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-full shadow-lg transition-all transform hover:scale-105 duration-300">
              Get Insurance Quote
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-emerald-800"
          >
            Why Rural Insurance Matters
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto"
          >
            Protecting the livelihoods of 65% of India's population against natural calamities and uncertainties
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-emerald-800 mb-6">Securing Rural Livelihoods</h2>
            <p className="text-gray-700 mb-6">
              Rural insurance provides a safety net for farmers and rural communities against unpredictable weather, crop failures, livestock diseases, and other risks that threaten their livelihoods.
            </p>
            <ul className="space-y-4 text-gray-700">
              {[
                "Protection against crop failure due to natural calamities",
                "Livestock insurance for cattle, poultry, and other animals",
                "Coverage for agricultural equipment and machinery",
                "Financial security for rural families",
                "Government-backed schemes with premium subsidies",
                "Support during drought, floods, and other disasters"
              ].map((item, index) => (
                <motion.li 
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * index }}
                >
                  <div className="mt-1 text-emerald-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96 flex items-center justify-center text-gray-500"
          >
            Rural Insurance Image
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-md text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="text-xl font-semibold text-emerald-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Insurance Types */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-emerald-800"
          >
            Our Rural Insurance Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto"
          >
            Comprehensive coverage for every aspect of rural life and agriculture
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {ruralInsuranceTypes.map((title, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03, duration: 0.3 }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-xl shadow-md border border-gray-100 hover:border-emerald-300 hover:shadow-lg transition-all p-5"
            >
              <h3 className="font-semibold text-gray-800">{title}</h3>
            </motion.div>
          ))}
        </div>

        {/* Government Schemes */}
        <div className="mt-16 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="p-8 md:p-12 text-white">
              <motion.h3
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="text-3xl font-bold mb-6"
              >
                Government-Backed Schemes
              </motion.h3>
              <motion.ul 
                className="space-y-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2, staggerChildren: 0.1 }}
              >
                {[
                  "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
                  "Livestock Insurance Scheme",
                  "National Livestock Mission",
                  "Modified National Agricultural Insurance Scheme (MNAIS)",
                  "Weather Based Crop Insurance Scheme (WBCIS)",
                  "Kisan Credit Card Scheme with insurance coverage"
                ].map((item, index) => (
                  <motion.li 
                    key={index}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                  >
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-emerald-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="mt-8"
              >
                <button className="px-6 py-3 bg-white text-emerald-700 font-semibold rounded-full shadow-md hover:bg-gray-100 transition-all">
                  Learn About Subsidies
                </button>
              </motion.div>
            </div>
            <div className="hidden md:block relative h-full">
              <div className="absolute inset-0 bg-gradient-to-l from-emerald-400/20 to-teal-500/20"></div>
              <div className="grid grid-cols-2 gap-4 p-4">
                {[
                  { title: "Crop Insurance" },
                  { title: "Livestock" },
                  { title: "Equipment" },
                  { title: "Rural Health" }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl aspect-square flex flex-col items-center justify-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="text-white text-sm font-medium">{item.title}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-emerald-800 text-center mb-12">Simple Claim Process</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: "Report Incident", desc: "Inform us within 24 hours" },
              { title: "Submit Documents", desc: "Provide required paperwork" },
              { title: "Assessment", desc: "Our team evaluates your claim" },
              { title: "Receive Payment", desc: "Quick settlement to your account" }
            ].map((step, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-lg font-semibold text-emerald-800 mb-2">{step.title}</div>
                <div className="text-gray-600">{step.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="bg-emerald-700 py-16 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Get Personalized Advice
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl opacity-90 max-w-2xl mx-auto mb-8"
          >
            Chat with our rural insurance experts on WhatsApp
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-3 bg-white text-emerald-700 font-semibold rounded-full shadow-md hover:bg-gray-100 transition-all"
            >
              Message on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}