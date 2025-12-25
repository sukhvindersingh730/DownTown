import React from "react";
// import { NavLink } from "react-router-dom";
import navlogo from "../assets/image/nav_logo.webp";

const Navbar1 = () => {
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Men", path: "/about" },
    { name: "Women", path: "/services" },
    { name: "Kids", path: "/portfolio" },
  ];

  return (
    <header>
    <nav className="navbar">
        <div className="nav_logo">
          <img src={navlogo} alt="Logo" />
        </div>

        <div className="nav_menu">
          <ul>
            {menuItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.path}
                  className={({ isActive }) =>
                    isActive ? "active" : ""
                  }
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="nav_icon">
          <i className="fa-solid fa-magnifying-glass"></i>
          <i className="fa-regular fa-user"></i>
          <i className="fa-solid fa-bag-shopping"></i>
        </div>

    </nav>
    </header>
  );
};

export default Navbar1;
