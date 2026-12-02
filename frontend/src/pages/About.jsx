import SectionHeading from "../components/SectionHeading.jsx";
import { education, profile } from "../config/portfolio";

export default function About() {
  return (
    <section><div className="container">
      <SectionHeading title="About Me" subtitle="A short introduction, and what I am working towards." />
      <div className="card" style={{ marginBottom: 18 }}><p>{profile.about}</p></div>
      <h3 style={{ marginBottom: 10 }}>Career Objective</h3>
      <div className="card" style={{ marginBottom: 18 }}><p>{profile.careerObjective}</p></div>
      <h3 style={{ marginBottom: 10 }}>Education</h3>
      {education.map((e) => (
        <div className="card" key={e.id} style={{ marginBottom: 12 }}>
          <h3>{e.degree}</h3>
          <p>{e.institution}{e.university ? ` · ${e.university}` : ""}</p>
          <p>{e.startYear} — {e.endYear || "Present"}</p>
          <p>{e.description}</p>
        </div>
      ))}
      <h3 style={{ margin: "18px 0 10px" }}>Interests</h3>
      <div>{profile.interests.map((i) => <span className="tag" key={i}>{i}</span>)}</div>
    </div></section>
  );
}
