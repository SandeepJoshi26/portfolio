import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

import { portfolioApi } from "../services/api";
import { projects as cfgProjects } from "../config/portfolio";

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    portfolioApi.getProject(id)
      .then((p) => { if (!cancelled) setProject(p); })
      .catch(() => {
        if (cancelled) return;
        const local = cfgProjects.find((p) => String(p.id) === String(id));
        if (local) setProject(local);
        else setError("Project not found.");
      });
    return () => { cancelled = true; };
  }, [id]);

  if (error) return <section><div className="container"><p className="empty">{error}</p><Link to="/projects">← Back to projects</Link></div></section>;
  if (!project) return <section><div className="container"><p className="empty">Loading project…</p></div></section>;

  const techs = project.techStack || project.tech_list || [];
  const github = project.githubUrl || project.github_url;
  const live = project.liveUrl || project.live_url;
  return (
    <section><div className="container">
      <Link to="/projects">← Back to projects</Link>
      <h1 style={{ marginTop: 16 }}>{project.title}
        {project.isSample || project.is_sample ? <span className="badge-sample">SAMPLE</span> : null}
      </h1>
      <p className="section-sub" style={{ marginTop: 12 }}>{project.description}</p>
      <div>{techs.map((t) => <span className="tag tag-accent" key={t}>{t}</span>)}</div>
      <div className="card-links" style={{ marginTop: 20 }}>
        {github ? <a href={github} target="_blank" rel="noreferrer"><FaGithub /> GitHub repository</a> : <span style={{ color: "var(--muted)" }}>No public repo link yet.</span>}
        {live ? <a href={live} target="_blank" rel="noreferrer"><FaExternalLinkAlt /> Live demo</a> : null}
      </div>
    </div></section>
  );
}
