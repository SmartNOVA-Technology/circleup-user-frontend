const circles = ['Personal', 'Group', 'Business'] as const;
export default function Home() {
  return <main className="welcome">
    <section className="hero" aria-labelledby="welcome-title">
      <header className="brand"><span className="brand-mark" aria-hidden="true"><i/><i/><i/></span>CircleUp</header>
      <div className="hero-content">
        <h1 id="welcome-title">Make everyday coordination easier.</h1>
        <p>Bring your plans, tasks and people together in one place.</p>
        <div className="circles" aria-label="Workspace types">
          {circles.map((circle) => <span key={circle}>{circle}</span>)}
        </div>
      </div>
      <footer className="foundation-note">Development preview · Account access will be available in the next phase.</footer>
    </section>
  </main>;
}
