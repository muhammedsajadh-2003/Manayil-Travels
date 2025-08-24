// src/pages/services/VehicleInsurance.tsx
import { motion } from "framer-motion";
import { Car, Truck, Gauge, Key, ShieldCheck, Bike, CreditCard, Activity } from "lucide-react"; // Icons
import vehicleInsuranceImg from "@/assets/vehicle-insurance.jpg";

const insuranceTypes = [
  { icon: Car, title: "Private Car" },
  { icon: Bike, title: "Two Wheeler" },
  { icon: Truck, title: "Commercial Vehicle" },
  { icon: Truck, title: "Fleet" },
  { icon: Gauge, title: "Pay As You Drive (Private Car)" },
  { icon: Key, title: "Pay As You Drive (Small Scale)" },
  { icon: ShieldCheck, title: "Standalone CPA Cover" },
  { icon: CreditCard, title: "Standalone OD for Motor PC" },
  { icon: Activity, title: "Standalone OD for Motor TW" },
];

export default function VehicleInsurance() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-yellow-100 via-white to-yellow-50 py-20 px-6 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl font-extrabold text-yellow-700 mb-4">Comprehensive Vehicle Insurance Plans</h1>
          <p className="text-xl text-gray-700">
            Protect your vehicle with our fast, reliable, and affordable insurance options — trusted by thousands.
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
          <h2 className="text-3xl font-semibold mb-4 text-yellow-800">We Cover All Your Vehicle Needs</h2>
          <ul className="list-disc list-inside text-gray-800 space-y-2">
            <li>Car, Bike, and Commercial Vehicle Insurance</li>
            <li>Instant Policy Issuance</li>
            <li>Renewal Reminders & Fast Claims</li>
            <li>Third-party & Comprehensive Coverage</li>
            <li>24x7 Customer Support Assistance</li>
          </ul>
        </motion.div>

        <motion.img
          src={vehicleInsuranceImg}
          alt="Vehicle Insurance"
          className="rounded-xl shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        />
      </section>

      {/* Types of Insurance Section */}
      <section className="bg-white py-16 px-6 md:px-20">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-yellow-700">Types of Vehicle Insurance We Offer</h2>
          <p className="text-gray-600 mt-2">Choose the policy that best suits your needs and drive with confidence.</p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {insuranceTypes.map(({ icon: Icon, title }, index) => (
            <motion.div
              key={index}
              className="bg-yellow-50 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="bg-yellow-100 p-4 rounded-full mb-4">
                <Icon className="w-8 h-8 text-yellow-700" />
              </div>
              <h3 className="text-lg font-semibold text-yellow-800">{title}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-yellow-50 py-12 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8"
        >
          <h3 className="text-2xl font-bold text-yellow-700 mb-4">Why Choose Manayil Vehicle Insurance?</h3>
          <p className="text-gray-700 mb-2">
            We partner with trusted providers to bring you the best insurance policies for your vehicle with no hidden charges.
          </p>
          <p className="text-gray-700">
            Our digital-first approach ensures quick documentation, transparency, and complete peace of mind.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
