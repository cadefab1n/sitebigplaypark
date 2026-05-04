/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Parties from "./pages/Parties";
import Gallery from "./pages/Gallery";
import Booking from "./pages/Booking";
import Admin from "./pages/Admin";
import Footer from "./components/Footer";

import Login from "./pages/Login";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/festas" element={<Parties />} />
            <Route path="/galeria" element={<Gallery />} />
            <Route path="/agendar" element={<Booking />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin/*" element={<Admin />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}


