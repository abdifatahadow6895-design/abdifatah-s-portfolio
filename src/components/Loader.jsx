import "./Loader.css";

export default function Loader() {
  return (
    <div className="loader" role="status" aria-live="polite" aria-label="Loading portfolio">
      <div className="loader__orb loader__orb--blue" />
      <div className="loader__orb loader__orb--cyan" />
      <div className="loader__mark">
        <span>&lt;AH</span>
        <b>/&gt;</b>
      </div>
      <p>Loading experience</p>
    </div>
  );
}
