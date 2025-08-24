import React from "react";
import Header from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <section className="min-h-screen flex flex-col overflow-x-hidden bg-gray-50 text-gray-900">
      {/* Fixed Header */}
      <header className="w-full fixed top-0 left-0 z-50 bg-white shadow-md ">
        <Header />
      </header>

      {/* Main Content Area */}
      <main className={`flex-1 w-full pt-16 px-6 md:px-12 lg:px-20 ${className}`}>
        {children}
      </main>

      {/* Sticky Footer */}
      <footer className="w-full mt-auto bg-white shadow-t">
        <Footer />
      </footer>
    </section>
  );
};

export default Layout;
