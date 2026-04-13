import React from 'react'

import logo from "../assets/hero.png";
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
      <button classname="btn1">LOGIN</button>
    </div>
  )
}
export default Navbar;