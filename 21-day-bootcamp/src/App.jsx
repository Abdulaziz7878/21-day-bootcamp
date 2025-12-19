import { NavLink, Route, Routes } from "react-router-dom";
import "./App.css";
import { BOOTCAMP_NAME } from "./data/bootcampData";
import logoImage from "./assets/Logo.jpg";
import Home from "./pages/Home";
import Curriculum from "./pages/Curriculum";
import DayDetail from "./pages/DayDetail";
import Instructor from "./pages/Instructor";
import Pricing from "./pages/Pricing";
import Faq from "./pages/Faq";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="app-root">
      <header className="top-nav">
        <div className="container nav-content">
          <div className="brand">
            <img
              src={logoImage}
              alt="21 Day Bootcamp Logo"
              className="brand-logo"
            />
            <div className="brand-text">
              <span className="brand-name">{BOOTCAMP_NAME}</span>
              <span className="brand-subtitle">Job Readiness Bootcamp</span>
            </div>
          </div>
          <nav className="nav-links">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/curriculum">Curriculum</NavLink>
            <NavLink to="/dashboard">My Progress</NavLink>
            <NavLink to="/instructor">Instructor</NavLink>
            <NavLink to="/pricing">Pricing</NavLink>
            <NavLink to="/faq">FAQ</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </div>
      </header>

      <main className="main-content container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/curriculum" element={<Curriculum />} />
          <Route path="/day/:dayId" element={<DayDetail />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/instructor" element={<Instructor />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <p>
            © {new Date().getFullYear()} {BOOTCAMP_NAME}. All rights reserved.
          </p>
          <p className="footer-note">
            This platform is the central home for daily materials, exercises,
            reflections, and progress tracking.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
