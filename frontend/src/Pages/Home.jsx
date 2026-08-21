import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

import HeroSection from "../components/HeroSection.jsx";
import About from "../components/About.jsx";
import Qualities from "../components/Qualities.jsx";
import WhoAreWe from "../components/WhoAreWe.jsx";
import Team from "../components/Team.jsx";
import Reservation from "../components/Reservation.jsx";
import Footer from "../components/Footer.jsx";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const el = document.getElementById(location.state.scrollTo);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 150);
      }
    }
  }, [location.state]);

  return (
    <>
      <HeroSection />
      <About />
      <Qualities />
      <WhoAreWe />
      <Team />
      <Reservation />
      <Footer />
    </>
  );
};

export default Home;