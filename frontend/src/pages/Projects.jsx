import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import ProjectCard from "../components/ProjectCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { projectCategories } from "../config/portfolio";
import { fetchProjects } from "../store/portfolioSlice.js";

export default function Projects() {
  const dispatch = useDispatch();
  const projects = useSelector((s) => s.portfolio.projects);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  useEffect(() => { dispatch(fetchProjects()); }, [dispatch]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const techs = (p.techStack || p.tech_list || []).join(" ").toLowerCase();
      const matchesQuery = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || techs.includes(q);
      const matchesCat = category === "all" || p.category === category;
      return matchesQuery && matchesCat;
    });
  }, [projects, query, category]);

  return (
    <section><div className="container">
      <SectionHeading title="Projects" subtitle="Search, filter by category, or open a project for details and links." />
      <div className="toolbar">
        <input type="search" placeholder="Search projects or technologies…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search projects" style={{ flex: 1, minWidth: 220 }} />
        {projectCategories.map((c) => (
          <button key={c.value} className={`filter-btn ${category === c.value ? "active" : ""}`} onClick={() => setCategory(c.value)}>{c.label}</button>
        ))}
      </div>
      {filtered.length === 0
        ? <p className="empty">No projects match that search. Try a different keyword or category.</p>
        : <div className="grid grid-2">{filtered.map((p) => <ProjectCard key={p.id} project={p} />)}</div>}
    </div></section>
  );
}
