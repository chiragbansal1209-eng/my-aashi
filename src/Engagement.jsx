
import React, { useState } from "react";
import "./Engagement.css";

const photos = [
  "/images/p11.jpeg",
  "/images/p12.jpeg",
  "/images/p13.jpeg",
  "/images/p14.jpeg",
  "/images/p15.jpeg",
  "/images/p16.jpeg",
];

export default function Engagement() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [surprise, setSurprise] = useState(false);
  const [music, setMusic] = useState(false);

  const playMusic = () => {
    const audio = document.getElementById("loveMusic");
    if (!audio) return;

    if (music) audio.pause();
    else audio.play().catch(() => {});

    setMusic(!music);
  };

  return (
    <div className="love-page">
      <audio id="loveMusic" loop>
        <source src="/music/romantic-song.mp3" type="audio/mpeg" />
      </audio>

      <nav className="navbar">
        <div className="logo">C <span>♡</span> A</div>
        <button className="music-btn" onClick={playMusic}>
          {music ? "♫ Music On" : "♫ Play Music"}
        </button>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">A SPECIAL CELEBRATION OF LOVE</span>
          <div className="ring">💍</div>
          <h1>Chirag <span>♡</span> Aashi</h1>
          <p className="forever">Our Forever Begins...</p>
          <p className="hero-description">
            Two hearts, one beautiful journey, and a lifetime of memories
            waiting to be made.
          </p>
          <a href="#story" className="gold-button">
            Explore Our Story ↓
          </a>
          <div className="hero-bottom">✦ MADE WITH LOVE ✦</div>
        </div>
        <div className="floating-heart heart-one">♡</div>
        <div className="floating-heart heart-two">♥</div>
        <div className="floating-heart heart-three">✧</div>
      </section>

      <section className="intro" id="story">
        <span className="eyebrow">TWO SOULS, ONE DESTINY</span>
        <h2>And so, our story continues...</h2>
        <p>
          Some moments become memories. Some people become home.
          And some love stories are simply forever.
        </p>
        <div className="heart-divider">♡ ✦ ♡</div>
      </section>

      <section className="gallery">
        <span className="eyebrow">OUR LITTLE WORLD</span>
        <h2>Captured Moments 📸</h2>
        <p className="section-description">
          Every picture holds a thousand beautiful feelings.
        </p>

        <div className="photo-grid">
          {photos.map((photo, index) => (
            <div className={`photo-card photo-${index + 1}`} key={photo}>
              <div className="photo-image">
                <img
                  src={photo}
                  alt={`Chirag and Aashi memory ${index + 1}`}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement.classList.add("photo-placeholder");
                  }}
                />
                <span>♡</span>
              </div>
              <p>{[
                "A beautiful beginning",
                "My favourite smile",
                "Together is home",
                "Endless happiness",
                "You & Me",
                "Forever memories"
              ][index]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="timeline">
        <span className="eyebrow">A JOURNEY OF LOVE</span>
        <h2>Our Beautiful Story</h2>
        <div className="timeline-items">
          <div className="timeline-item">
            <span>♡</span>
            <div>
              <h3>The First Hello</h3>
              <p>One little moment that started something magical.</p>
            </div>
          </div>
          <div className="timeline-item">
            <span>✦</span>
            <div>
              <h3>Falling in Love</h3>
              <p>Little conversations turned into our favourite memories.</p>
            </div>
          </div>
          <div className="timeline-item">
            <span>💍</span>
            <div>
              <h3>The Forever Promise</h3>
              <p>Two hearts choosing each other, today and always.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="letter-section">
        <div className="letter-card">
          <div className="letter-icon">💌</div>
          <span className="eyebrow">A LITTLE SOMETHING FOR YOU</span>
          <h2>A Letter From My Heart</h2>
          <p>Some feelings are too beautiful to keep unspoken...</p>
          <button className="gold-button" onClick={() => setLetterOpen(true)}>
            Open Your Love Letter ♡
          </button>
        </div>
      </section>

      <section className="surprise-section">
        <div className="surprise-content">
          <span className="eyebrow">ONE LAST LITTLE SURPRISE</span>
          <h2>Hey Aashi, are you ready? 🥹</h2>
          <p>I have something special to tell you...</p>
          <button
            className="surprise-button"
            onClick={() => setSurprise(!surprise)}
          >
            {surprise ? "Hide My Surprise ♡" : "Open Your Surprise 🎁"}
          </button>

          {surprise && (
            <div className="surprise-message">
              <div className="big-heart">❤️</div>
              <h2>Dear Aashi,</h2>
              <p>
                If I could choose one person to laugh with, dream with,
                grow with and spend every tomorrow with...
              </p>
              <h3>I'd choose YOU. Every single time. ❤️</h3>
              <p>Forever yours, Chirag.</p>
              <div>💖 ✨ 💍 ✨ 💖</div>
            </div>
          )}
        </div>
      </section>

      <footer>
        <div className="footer-heart">♡</div>
        <h2>Chirag <span>❤️</span> Aashi</h2>
        <p>Two hearts. One promise. Infinite love.</p>
        <p className="copyright">MADE WITH ♡ FOR OUR FOREVER</p>
      </footer>

      {letterOpen && (
        <div className="modal-overlay" onClick={() => setLetterOpen(false)}>
          <div className="letter-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setLetterOpen(false)}>
              ×
            </button>
            <div className="letter-icon">💌</div>
            <h2>My Dearest Aashi,</h2>
            <p>
              I don't know what tomorrow holds, but I know who I want beside
              me through all of it.
            </p>
            <p>
              Your smile makes ordinary days special. Your happiness means
              the world to me. And every moment with you is a memory I want
              to treasure forever.
            </p>
            <p>
              Thank you for being part of my story. This is not just a
              beginning of a new chapter, it's the beginning of our forever.
            </p>
            <h3>With all my love,</h3>
            <h2>Yours, Chirag ❤️</h2>
          </div>
        </div>
      )}
    </div>
  );
}
