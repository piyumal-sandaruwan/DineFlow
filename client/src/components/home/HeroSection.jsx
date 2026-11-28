export default function HeroSection() {
  return (
    <section id="top" className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-rule" /> SEASONAL COOKING · WARM HOSPITALITY</p>
        <h1>Good food is the beginning of <em>everything.</em></h1>
        <p className="hero-description">A neighborhood table for thoughtfully sourced ingredients, slow lunches, and the kind of evenings that linger.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#menu">Explore the menu <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="#story">A little about us <span aria-hidden="true">→</span></a>
        </div>
        <div className="hero-footnote"><span className="hero-dot" /> Made fresh, served with care</div>
      </div>
      <div className="hero-visual">
        <img src="/images/restaurant-hero.png" alt="Fresh handmade pasta with basil and parmesan on a sunlit table" />
        <div className="hero-stamp" aria-label="Made slowly, shared gladly">
          <span>MADE SLOWLY</span>
          <span className="stamp-dot" aria-hidden="true" />
          <span>SHARED GLADLY</span>
        </div>
        <span className="image-caption">A seat is always waiting.</span>
      </div>
    </section>
  )
}
