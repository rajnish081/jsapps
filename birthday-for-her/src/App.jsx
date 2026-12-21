import "./index.css";

function App() {
  return (
    <main className="app">
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">A small birthday surprise for</p>

          {/* Change her name here */}
          <h1>Her Name ✨</h1>

          <p className="intro">
            You make ordinary moments feel a little brighter. This is a tiny
            place made to celebrate the wonderful person you are.
          </p>

          <a href="#about" className="button">
            Start the surprise
          </a>
        </div>

        <div className="hero-image-wrap">
          {/* Put a photo named her-photo.jpg inside public/photos */}
          <img
            src="/photos/her-photo.jpg"
            alt="A beautiful memory"
            className="hero-image"
          />
        </div>
      </section>

      <section id="about" className="about">
        <p className="eyebrow">A few things I admire about you</p>
        <h2>You have a rare kind of magic.</h2>

        <div className="qualities">
          <article className="quality-card">
            <span>🌻</span>
            <h3>Your kindness</h3>
            <p>
              You make people feel seen and comfortable just by being yourself.
            </p>
          </article>

          <article className="quality-card">
            <span>✨</span>
            <h3>Your energy</h3>
            <p>
              Your smile and presence have a way of making difficult days feel
              lighter.
            </p>
          </article>

          <article className="quality-card">
            <span>💫</span>
            <h3>Your uniqueness</h3>
            <p>
              There is nobody quite like you, and that is something worth
              celebrating.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default App;