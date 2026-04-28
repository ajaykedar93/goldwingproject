import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Pages/Home/Navbar";
import Home from "./Pages/Home/Home";
import Visit from "./Pages/Visit/Visit";
import BookingStatus from "./Pages/Visit/BookingStatus";
import Contact from "./Pages/Visit/Contact"; // ✅ ADD THIS
import Footer from "./Pages/Home/Footer";
import About from "./Pages/Visit/About";
import Gallery from "./Pages/Visit/Gallery";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/visit" element={<Visit />} />
         <Route path="/about" element={<About />} />
         <Route path="/gallery" element={<Gallery />} />
        <Route path="/booking-status" element={<BookingStatus />} />
        <Route path="/contact" element={<Contact />} /> {/* ✅ NEW ROUTE */}
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;