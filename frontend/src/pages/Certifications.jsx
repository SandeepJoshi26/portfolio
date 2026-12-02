import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import SectionHeading from "../components/SectionHeading.jsx";
import { fetchCertifications } from "../store/portfolioSlice.js";

export default function Certifications() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.portfolio.certifications);
  useEffect(() => { dispatch(fetchCertifications()); }, [dispatch]);
  return (
    <section><div className="container">
      <SectionHeading title="Certifications" subtitle="Only real certificates are listed here. Anything labelled SAMPLE is a placeholder to replace — it is not a real credential." />
      <div className="grid grid-2">
        {items.map((c) => (
          <div className="card" key={c.id}>
            <h3>{c.name}{c.isSample || c.is_sample ? <span className="badge-sample">SAMPLE</span> : null}</h3>
            <p>{c.issuer}</p>
            {c.issueDate || c.issue_date ? <p>Issued: {c.issueDate || c.issue_date}</p> : null}
            {c.description ? <p>{c.description}</p> : null}
            {(c.credentialUrl || c.credential_url) ? <div className="card-links"><a href={c.credentialUrl || c.credential_url} target="_blank" rel="noreferrer">View credential →</a></div> : null}
          </div>
        ))}
      </div>
      {items.length === 0 && <p className="empty">No certifications added yet.</p>}
    </div></section>
  );
}
