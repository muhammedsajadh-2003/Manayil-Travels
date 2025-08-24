
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Briefcase,
  Package,
  Building2,
  Home,
  Wallet,
  Activity,
  AlertTriangle,
  Globe,
  FileText,
  Plane,
  Users,
  Lock,
  ShoppingBag,
  Ship,
  CreditCard,
  ClipboardList,
  Landmark,
  PiggyBank,
  Gift,
  LifeBuoy,
} from "lucide-react"; // Choose generic icons for variety
import insuranceImg from "@/assets/miscellaneous-insurance.png"; // Add your own image

const insuranceTypes = [
  { icon: ShieldCheck, title: "Advance Loss Of Profit Ins" },
  { icon: Plane, title: "Airline Hull Deductible Ins" },
  { icon: Plane, title: "Airline Hull Spares Liability" },
  { icon: Plane, title: "Airline Hull War Excess Liab" },
  { icon: Plane, title: "Aviation - Hull All Risk" },
  { icon: Plane, title: "Aviation - Hull Deductible" },
  { icon: Plane, title: "Aviation - Hull War Risk" },
  { icon: Users, title: "Aviation - Personal Accident" },
  { icon: Plane, title: "Aviation for Spares All Risk" },
  { icon: ShieldCheck, title: "Aviation Liability Insurance" },
  { icon: Users, title: "Aviation LOL (Group Named)" },
  { icon: Users, title: "Aviation PA (Group Named)" },
  { icon: Package, title: "Baggage Insurance" },
  { icon: Landmark, title: "Bankers Indemnity" },
  { icon: Gift, title: "Bhagyashree Insurance" },
  { icon: Lock, title: "Burglary Insurance" },
  { icon: Globe, title: "Carriers Couriers Legal" },
  { icon: Building2, title: "Contractor All Risks Insurance" },
  { icon: Building2, title: "Contractors Plant & Machinery" },
  { icon: Users, title: "Directors & Officers liability" },
  { icon: Users, title: "Employees Compensation" },
  { icon: Lock, title: "Fidelity Guarantee Insurance" },
  { icon: FileText, title: "Fire Declaration" },
  { icon: Home, title: "House Holder" },
  { icon: Home, title: "Householders Insurance" },
  { icon: ShieldCheck, title: "Janata PA Sukshma Bima Policy" },
  { icon: ShoppingBag, title: "Jewellers Block Insurance" },
  { icon: Briefcase, title: "Large Risk Project Insurance" },
  { icon: ShieldCheck, title: "Loss of Profit Insurance (MB)" },
  { icon: Ship, title: "Marine Cum Erection Insurance" },
  { icon: ShieldCheck, title: "MIP14-Gramin PA Sukshma Bima" },
  { icon: ShieldCheck, title: "MIP2 - Cattle Sukshma Bima" },
  { icon: ShieldCheck, title: "MIP5-Pig Sukshma Bima" },
  { icon: ShieldCheck, title: "MIP6- Camel Sukshma Bima" },
  { icon: Wallet, title: "Money Insurance" },
  { icon: Lock, title: "My Identity Theft Insurance" },
  { icon: Activity, title: "MyCyber Insurance" },
  { icon: Gift, title: "Nari Samman Bima" },
  { icon: AlertTriangle, title: "Neon Sign Insurance" },
  { icon: Package, title: "New India Flexi Laghu Udyam Suraksha" },
  { icon: Home, title: "New India Griha Suvidha Policy" },
  { icon: Home, title: "New India Home Safety Insurance" },
  { icon: Gift, title: "New India Mahila Udyam Bima policy" },
  { icon: ShieldCheck, title: "New India Pension Protect Personal Accident Policy" },
  { icon: Building2, title: "Office Protection" },
  { icon: Building2, title: "Office Protection Shield" },
  { icon: Package, title: "Other Misc Non Liab Policies" },
  { icon: Package, title: "Other Misc Non Liab Products" },
  { icon: ShieldCheck, title: "Package Liability" },
  { icon: Package, title: "Package Policy" },
  { icon: ShieldCheck, title: "Personal Accident" },
  { icon: ShieldCheck, title: "Personal Accident (Death & PTD)" },
  { icon: ShieldCheck, title: "Personal Accident Policy" },
  { icon: Package, title: "Plate Glass Insurance" },
  { icon: Package, title: "Portable Equipment Insurance" },
  { icon: Globe, title: "Pravasi Bhartiya Bima Yojana" },
  { icon: ShieldCheck, title: "Product Liability" },
  { icon: ClipboardList, title: "Professional Indemnity" },
  { icon: Globe, title: "Public Liability - Industrial" },
  { icon: ShieldCheck, title: "Raasta Aapatti Kavach Policy" },
  { icon: ShieldCheck, title: "Saral Suraksha Bhima New India" },
  { icon: ShoppingBag, title: "Shop Keeper" },
  { icon: ShoppingBag, title: "Shopkeepers Insurance" },
  { icon: Package, title: "Special Contingency Insurance" },
  { icon: AlertTriangle, title: "Stand Alone Terrorism" },
  { icon: FileText, title: "Standard Fire and Special Perils" },
  { icon: Landmark, title: "Stock Broker Indemnity" },
  { icon: ShieldCheck, title: "Students Safety" },
  { icon: ShieldCheck, title: "Students Safety Package" },
];

export default function MiscellaneousInsurance() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-100 via-white to-green-50 py-20 px-6 md:px-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl font-extrabold text-green-700 mb-4">
            Miscellaneous Insurance Plans
          </h1>
          <p className="text-xl text-gray-700">
            From aviation to household — a complete range of specialized insurance solutions for every need.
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
          <h2 className="text-3xl font-semibold mb-4 text-green-800">Why Choose Miscellaneous Insurance?</h2>
          <ul className="list-disc list-inside text-gray-800 space-y-2">
            <li>Extensive coverage across multiple industries</li>
            <li>Customizable plans to fit unique requirements</li>
            <li>Trusted by businesses & individuals nationwide</li>
            <li>Fast claim settlement process</li>
            <li>Expert support at every step</li>
          </ul>
        </motion.div>

        <motion.img
          src={insuranceImg}
          alt="Miscellaneous Insurance"
          className="rounded-xl shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        />
      </section>

      {/* Types of Insurance Section */}
      <section className="bg-white py-16 px-6 md:px-20">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-green-700">Types of Miscellaneous Insurance We Offer</h2>
          <p className="text-gray-600 mt-2">
            Explore our wide range of plans tailored for both individuals and businesses.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {insuranceTypes.map(({ icon: Icon, title }, index) => (
            <motion.div
              key={index}
              className="bg-green-50 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.02 }}
            >
              <div className="bg-green-100 p-4 rounded-full mb-4">
                <Icon className="w-8 h-8 text-green-700" />
              </div>
              <h3 className="text-lg font-semibold text-green-800">{title}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-green-50 py-12 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8"
        >
          <h3 className="text-2xl font-bold text-green-700 mb-4">Our Commitment</h3>
          <p className="text-gray-700 mb-2">
            We provide unmatched flexibility and protection in areas often overlooked by standard insurance policies.
          </p>
          <p className="text-gray-700">
            Whether it's aviation, property, or specialized liability coverage, our plans are tailored to safeguard what matters most.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
