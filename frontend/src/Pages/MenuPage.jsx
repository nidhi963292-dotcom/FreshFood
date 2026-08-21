import React from 'react';
import Menu from '../components/Menu.jsx';
import Footer from '../components/Footer.jsx';
import Navbar from '../components/Navbar.jsx';

const MenuPage = () => {
return (
// Renders the full menu content on its own page
    <>
      <Navbar />
      <Menu />
      <Footer />
    </>
  );
};

export default MenuPage;