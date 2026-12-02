import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import SectionHeading from "../components/SectionHeading.jsx";
import { skillCategoryLabels } from "../config/portfolio";
import { fetchSkills } from "../store/portfolioSlice.js";

export default function Skills() {
  const dispatch = useDispatch();
  const skills = useSelector((s) => s.portfolio.skills);
  useEffect(() => { dispatch(fetchSkills()); }, [dispatch]);
  return (
    <section><div className="container">
      <SectionHeading title="Skills" subtitle="Grouped by area. No percentages — a skill is either something I have used in a project or it is not listed." />
      <div className="grid grid-2">
        {Object.entries(skills).map(([cat, items]) => (
          <div className="card" key={cat}>
            <h3>{skillCategoryLabels[cat] || cat}</h3>
            <div style={{ marginTop: 10 }}>{items.map((s) => <span className="tag tag-accent" key={s}>{s}</span>)}</div>
          </div>
        ))}
      </div>
      <p className="section-sub" style={{ marginTop: 20 }}>Skills are editable in Django Admin (/admin) or in <code>frontend/src/config/portfolio.js</code>.</p>
    </div></section>
  );
}
