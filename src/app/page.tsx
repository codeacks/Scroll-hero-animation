import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <main>
      <HeroSection />

      <section className="after">
        <div className="after-inner">
          <div className="after-copy">
            <h2>Built for scroll quality</h2>
            <p>
              The updated version leans closer to the reference composition: stronger horizon depth, a road-first
              layout, and a pinned sequence where the car remains visually dominant while the copy exits early.
            </p>
          </div>

          <div className="detail-grid">
            <article className="detail-card">
              <h3>Motion system</h3>
              <p>GSAP powers the staggered intro, pinned scrub timeline, parallax offsets, and path alignment.</p>
            </article>
            <article className="detail-card">
              <h3>Performance</h3>
              <p>All major movement uses transforms and SVG path interpolation to avoid layout thrash during scroll.</p>
            </article>
            <article className="detail-card">
              <h3>Deployment</h3>
              <p>This file is static and can be published directly through GitHub Pages without a framework build.</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
