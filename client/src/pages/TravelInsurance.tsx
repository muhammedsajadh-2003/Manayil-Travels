// src/pages/services/TravelInsurance.tsx
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Plane, ShieldCheck, Globe2, Stethoscope } from "lucide-react"; // Icons
import travelInsuranceImg from "@/assets/travel-insurance.jpg";

const insuranceTypes = [
  { icon: Stethoscope, title: "Overseas Mediclaim Insurance Policy (Employment & Studies)" },
  { icon: Briefcase, title: "Overseas Mediclaim Insurance Policy (Business & Holiday)" },
  { icon: Globe2, title: "Overseas Travel Ease Policy (Business & Holiday)" },
];

export default function TravelInsurance() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-100 via-white to-blue-50 py-20 px-6 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl font-extrabold text-blue-700 mb-4">
            Comprehensive Travel Insurance Plans
          </h1>
          <p className="text-xl text-gray-700">
            Travel with peace of mind — from overseas mediclaim to all-round trip protection, we’ve got you covered.
          </p>
        </motion.div>
      </section>

      {/* Content Section */}
      <section className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto py-16 px-6 md:px-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-semibold mb-4 text-blue-800">Your Safety Beyond Borders</h2>
          <ul className="list-disc list-inside text-gray-800 space-y-2">
            <li>Coverage for medical emergencies abroad</li>
            <li>Protection for both leisure & business trips</li>
            <li>Lost baggage, trip cancellation & delay benefits</li>
            <li>24x7 worldwide customer assistance</li>
            <li>Hassle-free documentation & quick claims</li>
          </ul>
        </motion.div>

        <motion.img
          src={travelInsuranceImg}
          alt="Travel Insurance"
          className="rounded-xl shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        />
      </section>

      {/* Types of Insurance Section */}
      <section className="bg-white py-16 px-6 md:px-20">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-blue-700">
            Types of Travel Insurance We Offer
          </h2>
          <p className="text-gray-600 mt-2">
            Choose the policy that best suits your journey and explore the world worry-free.
          </p>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {insuranceTypes.map(({ icon: Icon, title }, index) => (
            <motion.div
              key={index}
              className="bg-blue-50 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="bg-blue-100 p-4 rounded-full mb-4">
                <Icon className="w-8 h-8 text-blue-700" />
              </div>
              <h3 className="text-lg font-semibold text-blue-800">{title}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-blue-50 py-12 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8"
        >
          <h3 className="text-2xl font-bold text-blue-700 mb-4">
            Why Choose Manayil Travel Insurance?
          </h3>
          <p className="text-gray-700 mb-2">
            We ensure that no matter where your travels take you, you are covered against unforeseen risks and expenses.
          </p>
          <p className="text-gray-700">
            From emergencies to minor inconveniences, our policies are designed to make your journeys smooth and stress-free.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
