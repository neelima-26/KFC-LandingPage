import React from 'react'
import logo from "../images/KFC-LOGO.jpg"

const Footer = () => {
  return (
    <div className="footer">

      <div className="footer-container">

        {/* Logo */}
        <div className="footer-logo">
          <img src={logo} alt="KFC Logo" />
        </div>

        {/* Columns */}
        <div className="footer-column">
          <h4>Legal</h4>
          <p>Terms and Conditions</p>
          <p>Privacy Center</p>
          <p>Disclaimer</p>
          <p>Caution Notice</p>
        </div>

        <div className="footer-column">
          <h4>KFC India</h4>
          <p>About KFC</p>
          <p>KFC Care</p>
          <p>Careers</p>
          <p>Our Golden Past</p>
        </div>

        <div className="footer-column">
          <h4>KFC Food</h4>
          <p>Menu</p>
          <p>Order Lookup</p>
          <p>Gift Card</p>
          <p>Nutrition & Allergen</p>
        </div>

        <div className="footer-column">
          <h4>Support</h4>
          <p>Get Help</p>
          <p>Contact Us</p>
          <p>KFC Feedback</p>
          <p>Privacy Center</p>
        </div>

        {/* Right side */}
        <div className="footer-right">
          <p className="find">📍 Find A KFC</p>

          <div className="store-buttons">
            <button>Google Play</button>
            <button>App Store</button>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>Copyright © KFC 2026 All rights reserved</p>
      </div>

    </div>
  )
}

export default Footer