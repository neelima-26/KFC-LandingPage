import React from 'react'

import logo from "../images/KFC-LOGO.jpg";
export const Navbar = () => {
  return (
    <div className = "navbar">
      <img src={logo}  alt="Logo"/>
      <ul>
        <li>Menu</li>
        <li>About</li>
        <li>Location</li>
        <li>Contact</li>
      </ul>
      <button className="btn1">LOGIN</button>
    </div>
  )
}
export default Navbar;