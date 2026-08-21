import React, { useState } from "react";
import { data } from "../restApi.json";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { BsCart3 } from "react-icons/bs";
import { FaUserCircle } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [show, setShow] = useState(false);
  const { getTotalItems } = useCart();
  const { user, isAuthenticated, logoutUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (sectionId) => {
    setShow(false);
    if (location.pathname === "/") {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/", { state: { scrollTo: sectionId } });
    }
  };

  const handleLogout = () => {
    setShow(false);
    logoutUser();
  };

  return (
    <>
      <nav>
        <Link to="/" className="logo" onClick={() => setShow(false)}>
          <img src="/logo_noBg.png" alt="Fresh Food Logo" className="logoImg" />
        </Link>
        <div className={show ? "navLinks showmenu" : "navLinks"}>
          <div className="links">
            {data[0].navbarLinks.map((element) => (
              <button
                key={element.id}
                className="navLinkBtn"
                onClick={() => handleNavClick(element.link)}
              >
                {element.title}
              </button>
            ))}
          </div>

          <div className="authButtons">
            {isAuthenticated ? (
              <div className="userProfile">
                <div className="userNameBadge">
                  <FaUserCircle className="userIcon" />
                  <span>{user?.name?.split(" ")[0] || "User"}</span>
                </div>
                <button className="logoutBtn" onClick={handleLogout}>
                  LOGOUT
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" onClick={() => setShow(false)}>
                  <button className="loginBtn">LOGIN</button>
                </Link>
                <Link to="/signup" onClick={() => setShow(false)}>
                  <button className="signupBtn">SIGN UP</button>
                </Link>
              </>
            )}
          </div>

          <Link to="/cart" onClick={() => setShow(false)} className="cartIcon">
            <BsCart3 />
            {getTotalItems() > 0 && (
              <span className="cartBadge">{getTotalItems()}</span>
            )}
          </Link>

          <Link to="/menu" onClick={() => setShow(false)}>
            <button className="menuBtn">OUR MENU</button>
          </Link>
        </div>
        <div className="hamburger" onClick={() => setShow(!show)}>
          <GiHamburgerMenu />
        </div>
      </nav>
    </>
  );
};

export default Navbar;