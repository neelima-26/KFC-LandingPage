import React from "react";
import swiggy from "../images/swiggy.png";
import zomato from "../images/zomato.png";
import kfc from "../images/kfc.png";

const Home = () => {
  
  return (
    <div className="home">
      <div className="left">
        <span className="title">TASTE THE BEST KFC CHICKEN.</span>
        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
        <div className="btns">
          <button className="btn1">ORDER NOW</button>
          <button className="btn2">KFC CHICKEN</button>
        </div>
        <div className="social">
          <span className="social-1">Also Avaiable On</span>
          <div className="social-icons">
            <img className="swiggy" src={swiggy} alt="swiggy" />
            <img className="zomato" src={zomato} alt="swiggy" />
          </div>
        </div>
      </div>
      <div className="right">
        <img className="kfc" src={kfc} alt="kfc" />
      </div>
    </div>
  )
}

export default Home