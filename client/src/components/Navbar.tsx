
// import { Link, useNavigate } from "react-router-dom";
// import { Button } from "./ui/button";
// import { useContext, useState } from "react";
// import { UserContext } from "@/context/userContext";
// import { Menu, X } from "lucide-react";

// const Header = ({ theme = "light" }: { theme?: "light" | "dark" }) => {
//   const isDark = theme === "dark";
//   const navigate = useNavigate();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const userContext = useContext(UserContext);
//   if (!userContext) {
//     throw new Error("useContext must be used within a UserProvider");
//   }
//   const { user, logout } = userContext;

//   const handleLogOut = async () => {
//     try {
//       const res = await fetch("/api/auth/logout", { method: "POST" });
//       if (res.ok) {
//         logout();
//         navigate("/sign-in");
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const patientItems = [
//     { title: "Appoinmnets", url: "/appointment" },
//     { title: "All Departments & Doctors", url: "/all-departments" },
   
//   ];

//   const doctorItems = [
//     { title: "My Appoinments", url: "/appointments" },
    
//   ];

//   const adminItems = [
//     { title: "Dashboard", url: "/dashboard" },
//     { title: "All Appoinmnets", url: "/all-appoinments" },
//     { title: "All Departments & Doctors", url: "/all-departments" },
    
//   ];

//   const items =
//     user?.role === "admin" ? adminItems : user?.role === "doctor" ? doctorItems : patientItems;

//   return (

//     <header className={`w-full h-16 px-4 sm:px-6 lg:px-8 ${isDark ? "text-white" : "text-black"} bg-transparent z-20 relative`}>
//       <div className="container mx-auto h-full flex items-center justify-between">
//         <Link to="/" className="text-2xl font-semibold">
//         MediConnect
//         </Link>

//         <div className="md:hidden flex items-center">
//           <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
//             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>

//         <nav
//           className={`${
//             isMenuOpen ? "flex" : "hidden"
//           } md:flex flex-col md:flex-row absolute md:relative top-16 md:top-0 left-0 w-full md:w-auto bg-white md:bg-transparent shadow-md md:shadow-none p-4 md:p-0 space-y-2 md:space-y-0 md:space-x-6`}
//         >
//           {/* <Link to="/home" className="text-sm font-medium hover:underline">
//             Home
//           </Link>
//           <Link to="/about" className="text-sm font-medium hover:underline">
//             About
//           </Link>
//           <Link to="/contact" className="text-sm font-medium hover:underline">
//             Contact
//           </Link> */}
//           {user &&
//             items.map(({ title, url }) => (
//               <Link key={title} className="text-sm font-medium hover:underline" to={url}>
//                 {title}
//               </Link>
//             ))}
//         </nav>

//         <div className="hidden md:flex items-center space-x-6">
//           {user ? (
//             <>
//               <p>
//                 Welcome <span className="font-semibold text-blue-600">{user.name}</span>
//               </p>
//               <span className="capitalize px-3 py-1 rounded-md bg-blue-600 text-white">
//                 {user.role}
//               </span>
//               <Button
//                 variant={`${isDark ? "secondary" : "default"}`}
//                 onClick={handleLogOut}
//                 className={isDark ? "bg-white text-black" : "bg-black text-white"}
//               >
//                 Sign Out
//               </Button>
//             </>
//           ) : (
//             <>
//               <Button variant="ghost" asChild>
//                 <Link to="/sign-in">Sign In</Link>
//               </Button>
//               <Button asChild variant={`${isDark ? "secondary" : "default"}`}>
//                 <Link to="/sign-up">Sign Up</Link>
//               </Button>
//             </>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;

// src/components/Navbar.tsx
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-xl mr-3">M</div>
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
            Manayil Travels
          </span>
        </div>
        
        <div className="hidden md:flex space-x-8">
          <a href="/" className="font-medium hover:text-blue-600 transition-colors">Home</a>
          <a href="#services" className="font-medium hover:text-blue-600 transition-colors">Services</a>
          <a href="#packages" className="font-medium hover:text-blue-600 transition-colors">Tour Packages</a>
       
          <a href="#contact" className="font-medium hover:text-blue-600 transition-colors">Contact</a>
        </div>
        
        <button className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-2 rounded-full font-medium hover:from-blue-700 hover:to-indigo-800 transition-all transform hover:scale-105 shadow-lg">
          Book Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;