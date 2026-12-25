import React from "react";
import "./WeddingPage.css";

const photos = {
  hero: "/images/p11.jpeg",
  story: "/images/p13.jpeg",
  flowers: "/images/p3.jpeg",
  venue: "/images/p4.jpeg",
  details: "/images/p5.jpeg",
  bride: "/images/p6.jpeg",
  groom: "/images/p7.jpeg"
};

export default function WeddingPage() {
  return (
    <main className="wedding-page">

      {/* HERO */}
      <section className="wedding-hero">
        <img className="hero-photo" src={photos.hero} alt="Chirag and Aashi" />

        <div className="hero-overlay" />

        <div className="vertical-names">
          <span>Chirag & Aashi</span>
          <small>E N G A G E M E N T</small>
        </div>

        <div className="hero-caption">
          <span>THE BEGINNING OF FOREVER</span>
          <h1>Two hearts.<br />One beautiful story.</h1>
          <p>13 December 2026</p>
        </div>

        <div className="hero-scroll">SCROLL TO EXPLORE ↓</div>
      </section>

      {/* OUR STORY */}
      <section className="story-panel">
        <div className="story-image-wrap">
          <img src={photos.story} alt="Our engagement" />
          <div className="image-frame" />
        </div>

        <div className="story-content">
          <span className="script-label">The beginning</span>
          <h2>OUR ENGANGEMENT STORY</h2>
          <div className="gold-line" />

          <p>
            Some stories are written in books, some in the stars.
            Ours began with a simple meeting and slowly became
            the most beautiful chapter of our lives.
          </p>

          <p>
            From our first hello on 8 September to the beautiful
            moments that brought us closer, every memory has
            made this journey more special.
          </p>

          <p>
            And now, we are ready to begin a lifetime of love,
            laughter, togetherness and countless memories.
          </p>

          <h3>Our day, our forever.</h3>
          <p className="story-date">CHIRAG & AASHI · 13.12.2026</p>
        </div>
      </section>

      {/* SCRAPBOOK */}
      <section className="scrapbook">
        <div className="scrap-heading">
          <span className="script-label">A little collection of us</span>
          <h2>WHEN & WHERE</h2>
        </div>

        <div className="scrap-cards">
          <article className="scrap-card">
            <img src={photos.flowers} alt="Wedding flowers" />
            <span>01 · THE CELEBRATION</span>
            <h3>A Beautiful Beginning</h3>
            <p>Celebrating the love that brought us together.</p>
          </article>

          <article className="scrap-card">
            <img src={photos.venue} alt="Wedding venue" />
            <span>02 · THE CELEBRATION</span>
            <h3>Our Special Day</h3>
            <p>Celebrating the love that brought us together.</p>
            
          </article>

          <article className="scrap-card">
            <img src={photos.details} alt="Wedding details" />
            <span>03 · THE LITTLE DETAILS</span>
            <h3>Made With Love</h3>
            <p>Every little detail, a memory to cherish forever.</p>
          </article>
        </div>
      </section>

      {/* THANK YOU */}
      <section className="thankyou-section">
        <span className="script-label">Our favourite people</span>
        <h2>THANKS FOR BEING THERE!</h2>
        <div className="gold-line center" />

        <div className="family-grid">
          <div className="family-card">
            <img src={photos.bride} alt="Aashi" />
            <div>
              <h3>Aashi</h3>
              <span>THE BEAUTIFUL BRIDE</span>
              <p>The heart of our beautiful story.</p>
            </div>
          </div>

          <div className="family-card">
            <img src={photos.groom} alt="Chirag" />
            <div>
              <h3>Chirag</h3>
              <span>THE LUCKY GROOM</span>
              <p>Ready for a lifetime of togetherness.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL */}
      <section className="wedding-footer">
        <span>TOGETHER IS A BEAUTIFUL PLACE TO BE</span>
        <h2>Chirag <i>&</i> Aashi</h2>
        <p>13 · 12 · 2026</p>
        <div className="footer-heart">♡</div>
        <small>MADE WITH LOVE · FOREVER BEGINS HERE</small>
      </section>

    </main>
  );
}