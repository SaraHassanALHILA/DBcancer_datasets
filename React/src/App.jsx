
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar"
import Home from "./pages/Home";
import About from "./pages/About";
import Analysis from "./pages/Analysis";

function App() {
  return (
    <>
     <BrowserRouter>
      <Navbar />
      
            <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
                <Route path="/analysis" element={<Analysis />} />

      </Routes>

    </BrowserRouter>
    
    </>
  );
}

export default App;













  


