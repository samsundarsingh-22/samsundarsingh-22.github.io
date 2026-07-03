import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Research from "./components/Research";
import Teaching from "./components/Teaching";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/research" element={<Research />} />
        <Route path="/teaching" element={<Teaching />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer className="bg-gray-100 text-center text-gray-600 py-4 mt-12 shadow-inner">
        © {new Date().getFullYear()} Sam Sundar Singh. All rights reserved.
      </footer>
    </Router>
  );
}

export default App;