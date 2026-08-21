import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (sectionId) => {
    if (location.pathname === "/") {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/", { state: { scrollTo: sectionId } });
    }
  };

  return (
    <footer>
      <div className="container">
        <div className="banner">
          <div className="left">Food for you</div>
          <div className="right">
            <p>CMRIT, Bengaluru</p>
            <p>Open: 05:00 PM - 12:00 AM</p>
          </div>
        </div>
        <div className="footer-nav">
          <h4>Quick Links</h4>
          <div className="footer-links">
            <button className="footerNavBtn" onClick={() => handleNavClick("heroSection")}>
              HOME
            </button>
            <button className="footerNavBtn" onClick={() => handleNavClick("about")}>
              ABOUT US
            </button>
            <button className="footerNavBtn" onClick={() => handleNavClick("qualities")}>
              SERVICES
            </button>
            <button className="footerNavBtn" onClick={() => handleNavClick("team")}>
              TEAM
            </button>
            <button className="footerNavBtn" onClick={() => handleNavClick("reservation")}>
              RESERVATION
            </button>
            <Link to="/menu" className="footerMenuLink">
              OUR MENU
            </Link>
          </div>
        </div>
        <div className="banner">
          <div className="left">
            <p>Developed By NIDHI</p>
          </div>
          <div className="right">
            <p>All Rights Reserved By Nidhi</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;