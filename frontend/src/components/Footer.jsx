import { FaGithub, FaLinkedin } from "react-icons/fa";

import { profile } from "../config/portfolio";

export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {profile.fullName} — Built with React + Django.</span>
        <span style={{ display: "flex", gap: 14 }}>
          {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>}
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>}
        </span>
      </div>
    </footer>
  );
}
