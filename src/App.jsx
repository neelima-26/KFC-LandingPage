import React from "react";
import './App.css';


import Navbar from "./beginner-Project/Navbar";
import Home from "./beginner-Project/Home";
import Menu from "./beginner-Project/Menu";
import About from "./beginner-Project/About";
import Location from "./beginner-Project/Location";
import Contact from "./beginner-Project/Contact";
import Footer from "./beginner-Project/Footer";

const App = () => {
    return <div>
        <Navbar />
         <Home />
         <Menu />
         <About />
        <Location />
        <Contact />
        <Footer />
    </div>
};
export default App