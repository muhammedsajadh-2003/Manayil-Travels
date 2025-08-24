// src/pages/services/VisitingVisa.tsx
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import visitingVisaImg from "@/assets/visiting-visa.jpg"; // Image required

export default function VisitingVisa() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-r from-emerald-100 via-white to-emerald-50 py-16 px-6 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-4">
            Visiting Visa Services
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Hassle-free short-term visa services for tourism, family visits, or business trips worldwide.
          </p>
        </motion.div>
      </section>

      <section className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto py-16 px-6 md:px-20 items-center">
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-semibold mb-4 text-emerald-700">What We Provide</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Tourist visa processing for popular destinations</li>
            <li>Family visit visas with embassy appointment support</li>
            <li>Business visitor visas with document verification</li>
            <li>Multiple-entry and single-entry visa options</li>
            <li>Application tracking & status updates</li>
          </ul>
          {/* <Button className="mt-6">Get Started</Button> */}
        </motion.div>

        <motion.img
          src={visitingVisaImg}
          alt="Visiting Visa"
          className="rounded-xl shadow-xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />
      </section>

      <section className="max-w-5xl mx-auto px-6 md:px-20 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="bg-emerald-50 border-l-4 border-emerald-400 p-6 rounded-lg shadow"
        >
          <h3 className="text-2xl font-bold mb-2 text-emerald-800">Why Choose Manayil Travels?</h3>
          <p className="text-gray-700">
            With our dedicated team and reliable global partners, we ensure a smooth and secure visa process.
            From filling out your application to embassy submission and follow-up — we handle everything for you.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
