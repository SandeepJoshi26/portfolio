import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section><div className="container" style={{ textAlign: "center" }}>
      <h1>404</h1>
      <p className="section-sub" style={{ margin: "12px auto" }}>That page does not exist. It may have moved, or the link may be wrong.</p>
      <Link className="btn btn-primary" to="/">Go Home</Link>
    </div></section>
  );
}
