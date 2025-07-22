import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./componenta/Navbar";
import Footer from "./componenta/Footer";
import Home from "./componenta/pages/Home";
import About from "./componenta/pages/About";
import Contact from "./componenta/pages/Contact";
import Account from "./componenta/pages/Account";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css'
export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact/:id" element={<Contact />} />
        <Route path="/account" element={<Account />} />
      </Routes>
      <Footer />
      <ToastContainer />
    </BrowserRouter>
  );
}
