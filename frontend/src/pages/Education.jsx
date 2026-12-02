import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import SectionHeading from "../components/SectionHeading.jsx";
import { fetchEducation } from "../store/portfolioSlice.js";

export default function Education() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.portfolio.education);
  useEffect(() => { dispatch(fetchEducation()); }, [dispatch]);
  return (
    <section><div className="container">
      <SectionHeading title="Education" subtitle="Degree, institution and academic details." />
      <div className="grid grid-2">
        {items.map((e) => (
          <div className="card" key={e.id}>
            <h3>{e.degree}</h3>
            <p>{e.institution}</p>
            {e.university ? <p>{e.university}</p> : null}
            <p>{e.startYear || e.start_year} — {(e.endYear ?? e.end_year) || "Present"}</p>
            {e.fieldOfStudy || e.field_of_study ? <p>{e.fieldOfStudy || e.field_of_study}</p> : null}
            {e.grade ? <p>Grade: {e.grade}</p> : null}
            {e.description ? <p>{e.description}</p> : null}
          </div>
        ))}
      </div>
    </div></section>
  );
}
