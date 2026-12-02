import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import About from "./pages/About.jsx";
import Certifications from "./pages/Certifications.jsx";
import Contact from "./pages/Contact.jsx";
import Education from "./pages/Education.jsx";
import Experience from "./pages/Experience.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import Projects from "./pages/Projects.jsx";
import Skills from "./pages/Skills.jsx";

const TITLES = {
  "/": "Sandeep Joshi — AI/ML Portfolio",
  "/about": "About — Sandeep Joshi",
  "/skills": "Skills — Sandeep Joshi",
  "/projects": "Projects — Sandeep Joshi",
  "/experience": "Experience — Sandeep Joshi",
  "/education": "Education — Sandeep Joshi",
  "/certifications": "Certifications — Sandeep Joshi",
  "/contact": "Contact — Sandeep Joshi",
};

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = TITLES[pathname] || "Sandeep Joshi — AI/ML Portfolio";
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/education" element={<Education />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
