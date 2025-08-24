// src/pages/RuralInsurance.tsx
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Activity,
  PiggyBank,
  Ship,
  Home,
  CreditCard,
  Package,
  Landmark,
  ClipboardList,
  Heart,
  Factory,
  Wrench,
  Droplets,
  Flower,
  Bike,
  Rabbit,
  Cow,
  Dog,
  Camel,
  Elephant,
  Crown,
  Gem,
  Fish,
  Bee,
  Package2,
  User,
  BadgePercent,
  ScrollText,
  CircleDollarSign,
  Shell,
  HandCoins,
} from "lucide-react";

export default function RuralInsurance() {
  // Map insurance types with appropriate icons
  const ruralInsuranceTypes = [
    { icon: Bike, title: "Animal Driven Cart Insurance" },
    { icon: Ship, title: "Brakish Water Prawn Insurance" },
    { icon: Camel, title: "Camel Insurance" },
    { icon: Cow, title: "Cattle Insurance" },
    { icon: Dog, title: "Dog Insurance" },
    { icon: Elephant, title: "Elephant Insurance" },
    { icon: Package, title: "Farmers Package Insurance" },
    { icon: Flower, title: "Floriculture Insurance" },
    { icon: Droplets, title: "Gobar Gas Insurance" },
    { icon: User, title: "Group Gramin Insurance" },
    { icon: Users, title: "Group Janta Insurance" },
    { icon: Bee, title: "Honeybee Insurance" },
    { icon: Activity, title: "Horse Donkey Pony Mule Insurance" },
    { icon: Flower, title: "Horticulture / Plantation Insurance" },
    { icon: Home, title: "Hut Insurance" },
    { icon: Fish, title: "Inland Fish Insurance" },
    { icon: CreditCard, title: "Kisan Credit Card Yojana" },
    { icon: Wrench, title: "Lift Irrigation Insurance" },
    { icon: Landmark, title: "Master Policy" },
    { icon: Activity, title: "MIP11-Animal Driven Sukshma Bima" },
    { icon: Wrench, title: "MIP12 - Lift Irrigation Bima" },
    { icon: Activity, title: "MIP18-Poultry Sukshma Bima Policy" },
    { icon: Fish, title: "MIP20-INLAND FISH SUKSHMA BIMA" },
    { icon: Activity, title: "MIP4-HorsDonkPoN Sukshma Bima" },
    { icon: Ship, title: "New India Shrimp/Prawn Insurance" },
    { icon: Bike, title: "Pedal Cycle Insurance" },
    { icon: User, title: "Personal Gramin Insurance" },
    { icon: User, title: "Personal Janta Insurance" },
    { icon: PiggyBank, title: "Pig Insurance" },
    { icon: Activity, title: "Poultry Insurance" },
    { icon: Wrench, title: "Pump Set Insurance" },
    { icon: Wrench, title: "Pump Set Insurance (Group)" },
    { icon: Rabbit, title: "Rabbit Insurance Scheme" },
    { icon: Crown, title: "Raj Rajeshwari Mahila Kalyan Yojana" },
    { icon: ShieldCheck, title: "SARAL SAMPURNA KISAN BIMA POLICY" },
    { icon: Activity, title: "Sheep and Goat Insurance" },
    { icon: Activity, title: "Sheep and Goat Sukshma Bima" },
    { icon: Activity, title: "Zoo And Circus Animal Insurance Scheme" },
  ];

  const features = [
    {
      icon: HandCoins,
      title: "Affordable Premiums",
      description: "Tailored plans with premiums designed for rural incomes"
    },
    {
      icon: ShieldCheck,
      title: "Comprehensive Coverage",
      description: "Protection against natural calamities, accidents, and more"
    },
    {
      icon: ClipboardList,
      title: "Simple Documentation",
      description: "Minimal paperwork with easy claim process"
    },
    {
      icon: CircleDollarSign,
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
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <feature.icon size={32} />
              </div>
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
          {ruralInsuranceTypes.map(({ icon: Icon, title }, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03, duration: 0.3 }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-xl shadow-md border border-gray-100 hover:border-emerald-300 hover:shadow-lg transition-all p-5"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-500 group-hover:text-white transition-all">
                  <Icon size={24} />
                </div>
                <h3 className="font-semibold text-gray-800">{title}</h3>
              </div>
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
                  { title: "Crop Insurance", icon: <Flower size={32} className="text-white" /> },
                  { title: "Livestock", icon: <Cow size={32} className="text-white" /> },
                  { title: "Equipment", icon: <Wrench size={32} className="text-white" /> },
                  { title: "Rural Health", icon: <Heart size={32} className="text-white" /> }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl aspect-square flex flex-col items-center justify-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="mb-2">{item.icon}</div>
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
              { icon: <ClipboardList size={32} />, title: "Report Incident", desc: "Inform us within 24 hours" },
              { icon: <ScrollText size={32} />, title: "Submit Documents", desc: "Provide required paperwork" },
              { icon: <BadgePercent size={32} />, title: "Assessment", desc: "Our team evaluates your claim" },
              { icon: <CircleDollarSign size={32} />, title: "Receive Payment", desc: "Quick settlement to your account" }
            ].map((step, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  {step.icon}
                </div>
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
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Message on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}