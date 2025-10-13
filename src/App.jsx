import FeatureSection from "./components/FeatureSection";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import Price from "./components/Price";
import Testimonials from "./components/Testimonials";
import Workflow from "./components/Workflow";
import Footer from "./components/Footer";
import Home from "./page/home";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./page/layout/mainLayout";
import SignIn from "./page/SignIn";

const App = () => {
  return (
    <>
        <Router>
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        {/* Wrap each page with MainLayout */}
        {/* <Route
          path="/"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        /> */}
        
        <Route
          path="/"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        />
        
      </Routes>
    </Router>
      {/* <Navbar />

     

      <Footer /> */}
    </>
  );
};

export default App;

