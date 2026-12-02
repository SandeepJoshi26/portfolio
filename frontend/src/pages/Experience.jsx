import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import SectionHeading from "../components/SectionHeading.jsx";
import { fetchExperience } from "../store/portfolioSlice.js";

const fmt = (d) => d ? new Date(d).toLocaleDateString("en-IN", { month: "short", year: "numeric" }) : "";

export default function Experience() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.portfolio.experience);
  useEffect(() => { dispatch(fetchExperience()); }, [dispatch]);
  return (
    <section><div className="container">
      <SectionHeading title="Experience" subtitle="Internships and work, newest first. Sample entries are labelled — no employer is invented." />
      <div className="timeline">
        {items.map((e) => (
          <div className="timeline-item card" key={e.id}>
            <p className="timeline-date">{fmt(e.startDate || e.start_date)} — {e.isCurrent || e.is_current ? "Present" : fmt(e.endDate || e.end_date)}</p>
            <h3>{e.role}{e.isSample || e.is_sample ? <span className="badge-sample">SAMPLE</span> : null}</h3>
            <p style={{ color: "var(--accent2)" }}>{e.organisation}</p>
            <p>{e.description}</p>
          </div>
        ))}
      </div>
      {items.length === 0 && <p className="empty">No experience added yet.</p>}
    </div></section>
  );
}
