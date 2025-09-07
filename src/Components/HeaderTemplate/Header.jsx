import { useContext } from 'react';
import './Header.css';
import { ThemeContext } from '../../ThemeContext';

import { FaSearch, FaBell, FaMoon, FaCog, FaComments } from "react-icons/fa";

const Header = ({ title }) => {
  return (
    <header className="header">
      {/* Left side: Title */}
      <h2 className="header-title">{title}</h2>

      {/* Middle: Search */}
      <div className="header-search">
        <input type="text" placeholder="Search here..." />
        <FaSearch className="search-icon" />
      </div>

      {/* Right side: Icons */}
      <div className="header-icons">
        <FaComments className="icon" />
        <FaBell className="icon" />
        <FaMoon className="icon" />
        <FaCog className="icon" />
      </div>
    </header>
  );
};

export default Header;