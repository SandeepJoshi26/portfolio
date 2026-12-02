import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import ProjectCard from "../components/ProjectCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { profile } from "../config/portfolio";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchProjects } from "../store/portfolioSlice.js";

export default function Home() {
  const dispatch = useDispatch();
  const projects = useSelector((s) => s.portfolio.projects);
  useEffect(() => { dispatch(fetchProjects()); }, [dispatch]);
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p style={{ color: "var(--accent2)" }}>Hello, I&apos;m</p>
            <h1>{profile.fullName}<br /><span className="gradient-text">{profile.title}</span></h1>
            <p className="lead">{profile.shortBio}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/projects">View Projects</Link>
              <a className="btn btn-outline" href="/resume.pdf" download>Download Resume</a>
              <Link className="btn btn-ghost" to="/contact">Contact Me →</Link>
            </div>
            <div className="socials">
              {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>}
              {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>}
            </div>
            <p className="hero-meta">{profile.location} · Open to AI/ML internships</p>
          </motion.div>
        </div>
      </section>
      <section>
        <div className="container">
          <SectionHeading title="Featured Projects" subtitle="A few things I have built and can demo." />
          <div className="grid grid-2">
            {featured.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
          <p style={{ marginTop: 20 }}><Link to="/projects">See all projects →</Link></p>
        </div>
      </section>
    </>
  );
}
