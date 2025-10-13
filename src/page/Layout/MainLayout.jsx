import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import React from "react";
import "../../index.css";

const MainLayout = ({ children }) => {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      
        {children}  {/* Page-specific content goes here */}


      {/* Footer */}
      <Footer />
</>
  );
};

export default MainLayout;
