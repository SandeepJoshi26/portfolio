export default function SectionHeading({ title, subtitle }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <h2>{title}</h2>
      {subtitle ? <p className="section-sub">{subtitle}</p> : null}
    </div>
  );
}
