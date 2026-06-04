import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Worcester from "./pages/Worcester";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/"          element={<Home />} />
          <Route path="/worcester" element={<Worcester />} />
          <Route path="/services"  element={<Services />} />
          <Route path="/gallery"   element={<Gallery />} />
          <Route path="/about"     element={<About />} />
          <Route path="/contact"   element={<Contact />} />
          <Route path="*"          element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
