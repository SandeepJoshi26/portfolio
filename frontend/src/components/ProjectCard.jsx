import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

export default function ProjectCard({ project }) {
  const techs = project.techStack || project.tech_list || [];
  return (
    <motion.article className="card" whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <h3>
        {project.title}
        {project.isSample || project.is_sample ? <span className="badge-sample">SAMPLE</span> : null}
      </h3>
      <p>{project.description}</p>
      <div style={{ marginTop: 10 }}>
        {techs.map((t) => <span className="tag" key={t}>{t}</span>)}
      </div>
      <div className="card-links">
        <Link to={`/projects/${project.id}`}>View details →</Link>
        {project.githubUrl || project.github_url ? <a href={project.githubUrl || project.github_url} target="_blank" rel="noreferrer"><FaGithub /> Code</a> : null}
        {project.liveUrl || project.live_url ? <a href={project.liveUrl || project.live_url} target="_blank" rel="noreferrer"><FaExternalLinkAlt /> Live demo</a> : null}
      </div>
    </motion.article>
  );
}
