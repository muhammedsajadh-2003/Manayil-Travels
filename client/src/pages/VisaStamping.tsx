// src/pages/services/VisaStamping.tsx
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import visaImg from "@/assets/visa-stamp.jpg"; // Add this image

export default function VisaStamping() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-r from-blue-100 via-white to-blue-50 py-16 px-6 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4">
            Visa Stamping Services
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Professional visa stamping for all countries with guaranteed support and processing assistance.
          </p>
        </motion.div>
      </section>

      <section className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto py-16 px-6 md:px-20 items-center">
        <motion.img
          src={visaImg}
          alt="Visa Stamping Process"
          className="rounded-xl shadow-xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-semibold mb-4 text-blue-700">How It Works</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Submit your passport and required documents.</li>
            <li>Choose the type of visa (Work, Visit, Business, etc.).</li>
            <li>We handle embassy appointments and paperwork.</li>
            <li>Visa stamping completed with status tracking.</li>
            <li>Delivery to your preferred address or office pickup.</li>
          </ul>
          {/* <Button className="mt-6">Get Started</Button> */}
        </motion.div>
      </section>
    </div>
  );
}
