import React from 'react'

const Location = () => {
  return (
    <div className="location">
      <h1>Our Location</h1>
      <p>Visit us at your nearest KFC outlet!</p>

      <div className="location-box">
        <div className="address">
          <h3>Address</h3>
          <p>MG Road, Vijayawada</p>
          <p>Andhra Pradesh, India</p>
        </div>

        <div className="map">
          <iframe
            src="https://www.google.com/maps?q=KFC%20Vijayawada&output=embed"
            width="100%"
            height="250"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  )
}

export default Location