// src/pages/services/HealthInsurance.tsx
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import healthInsuranceImg from "@/assets/health-insurance.jpg"; // 🖼️ Add this image

export default function HealthInsurance() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-50 to-white py-20 px-6 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl font-extrabold text-green-700 mb-4">Secure Your Health with Us</h1>
          <p className="text-xl text-gray-700">
            Affordable health insurance plans for you and your family — easy, reliable, and fast!
          </p>
        </motion.div>
      </section>

      {/* Info Section */}
      <section className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto py-16 px-6 md:px-20 items-center">
        <motion.img
          src={healthInsuranceImg}
          alt="Health Insurance"
          className="rounded-xl shadow-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        />

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-semibold mb-4 text-green-800">Our Health Insurance Covers</h2>
          <ul className="list-disc list-inside text-gray-800 space-y-2">
            <li>Cashless Treatment Across Top Hospitals</li>
            <li>Pre & Post Hospitalization Coverage</li>
            <li>Critical Illness & Accident Insurance</li>
            <li>Instant Policy Issuance</li>
            <li>Family Floater and Senior Citizen Plans</li>
          </ul>
          {/* <Button className="mt-6">Explore Health Plans</Button> */}
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-green-50 py-12 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8"
        >
          <h3 className="text-2xl font-bold text-green-700 mb-4">Why Manayil for Health Insurance?</h3>
          <p className="text-gray-700 mb-2">
            We help you choose the best health plans from reputed providers, ensuring complete medical security without the stress.
          </p>
          <p className="text-gray-700">
            Our dedicated team assists with documentation, renewals, and claims — making your healthcare journey smooth and hassle-free.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
