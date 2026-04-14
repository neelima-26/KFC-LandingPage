import React from 'react'
import Burger from "../images/Burger.png";
import Burgers from "../images/Burgers.png";
import CoolDrinks from "../images/CoolDrinks.png";
import Variety from "../images/Variety.png";

const Menu = () => {
  return (
    <div className="menu">
  <h1>Our Menu</h1>

  <div className="menu-container">
    
    <div className="menu-item">
      <img src={Burger} alt="" />
      <h3>Burger</h3>
      <p>₹120</p>
    </div>

    <div className="menu-item">
      <img src={Burgers} alt="" />
      <h3>Burgers</h3>
      <p>₹150</p>
    </div>

    <div className="menu-item">
      <img src={CoolDrinks} alt="" />
      <h3>Cool Drinks</h3>
      <p>₹60</p>
    </div>

    <div className="menu-item">
      <img src={Variety} alt="" />
      <h3>Combo</h3>
      <p>₹250</p>
    </div>

  </div>
</div>
  )
}

export default Menu