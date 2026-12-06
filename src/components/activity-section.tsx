export function ActivitySection() {
  return (
    <section className="section container">
      <div className="activity">
        <div className="activity-heading">
          <span className="eyebrow">FROM THE WORKBENCH</span>
          <a href="https://github.com/bashirhassan10?tab=repositories">
            Explore GitHub ↗
          </a>
        </div>
        <h3>Always building. Always learning.</h3>
        <p>Recently pushed public repositories, refreshed from GitHub.</p>
        <div aria-live="polite">
          <p className="activity-notice">Fetching recent work…</p>
        </div>
      </div>
    </section>
  );
}