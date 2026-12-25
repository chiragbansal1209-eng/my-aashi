import React, { useEffect, useState } from "react";
import "./OurUniverse.css";

const memories = [
  { date: "08 September", title: "The First Hello", emoji: "🌸", desc: "A simple meeting, an unforgettable beginning." },
  { date: "Our Beautiful Journey", title: "Getting Closer", emoji: "💗", desc: "Every conversation made you more special." },
  { date: "Our Engagement", title: "A Promise Forever", emoji: "💍", desc: "Two hearts, one beautiful beginning." },
  { date: "27 January", title: "Our Forever Begins", emoji: "✨", desc: "The day I get to call you my life partner." }
];

export default function OurUniverse() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [promise, setPromise] = useState(false);
  const [showSurprise, setShowSurprise] = useState(false);
  const [selected, setSelected] = useState(null);
  const [time, setTime] = useState({});

  useEffect(() => {
    const update = () => {
      const target = new Date("2027-01-27T00:00:00").getTime();
      const diff = Math.max(0, target - Date.now());
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="universe">
      <div className="stars">✦　 ·　 ✧　 ·　 ✦　 ·　 ✧　 ·　 ✦</div>

      <nav className="uni-nav">
        <span> C ♡ A </span>
        <span>OUR LITTLE UNIVERSE</span>
      </nav>

      <section className="uni-hero">
        <div className="hero-orbit">♡</div>
        <p className="eyebrow">A STORY WRITTEN IN THE STARS</p>
        <h1>In a universe of billions,<br />
          <i>I'd still choose you.</i>
        </h1>
        <p className="hero-names">Chirag <span>♥</span> Aashi</p>
        <p className="hero-sub">
          My favourite hello, my most beautiful journey,
          and my forever.
        </p>
        <button className="gold-btn" onClick={() =>
          document.getElementById("story").scrollIntoView({ behavior: "smooth" })
        }>
          ENTER OUR WORLD ↓
        </button>
        <div className="scroll-hint">SCROLL TO FEEL THE MAGIC</div>
      </section>

      <section className="countdown">
        <p className="eyebrow">COUNTING DOWN TO OUR FOREVER</p>
        <h2>One beautiful day. A lifetime of love.</h2>
        <div className="count-grid">
          {["days", "hours", "minutes", "seconds"].map(key => (
            <div className="count-box" key={key}>
              <strong>{time[key] ?? "00"}</strong>
              <span>{key}</span>
            </div>
          ))}
        </div>
        <p className="date-line">27 · 01 · 2027</p>
      </section>

      <section className="story-section" id="story">
        <p className="eyebrow">CHAPTERS OF US</p>
        <h2>Every love story has a beginning.</h2>
        <p className="section-sub">And mine became beautiful when it found you.</p>

        <div className="timeline">
          {memories.map((m, i) => (
            <div className={`memory ${i % 2 ? "right" : "left"}`} key={m.title}>
              <div className="memory-card">
                <span className="memory-emoji">{m.emoji}</span>
                <small>{m.date}</small>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="letter-section">
        <p className="eyebrow">A LITTLE SOMETHING FOR YOU</p>
        <h2>There's a letter with your name on it.</h2>
        <button className="envelope" onClick={() => setLetterOpen(!letterOpen)}>
          <span>{letterOpen ? "💌" : "✉️"}</span>
          <small>{letterOpen ? "CLOSE MY LETTER" : "TAP TO OPEN YOUR LETTER"}</small>
        </button>
        {letterOpen && (
          <div className="love-letter">
            <p>My dearest Aashi ji,</p>
            <p>
              Mujhe nahi pata pyaar ko perfect words mein kaise bayan karte hain.
              Bas itna jaanta hoon ki aap meri zindagi ka woh hissa ban gayi hain
              jiske bina ab koi bhi khushi poori nahi lagti.
            </p>
            <p>
              Main har din aapko samajhna chahta hoon, aapki smile ki wajah banna
              chahta hoon, aur har mushkil mein aapka haath thaam kar chalna chahta hoon.
            </p>
            <p>
              Zindagi chahe jaisi bhi ho, meri ek hi wish hai —
              har subah aapke saath ho aur har raat aapki muskurahat ke saath.
            </p>
            <p className="signature">Forever yours,<br />Chirag ❤️</p>
          </div>
        )}
      </section>

      <section className="gallery-section">
        <p className="eyebrow">LITTLE PIECES OF FOREVER</p>
        <h2>Our memories, our magic.</h2>
        <p className="section-sub">Replace these with your favourite photographs.</p>
        <div className="memory-gallery">
          {["🌷", "💞", "💍", "🌙"].map((emoji, i) => (
            <button className={`photo-placeholder photo-${i}`} key={i}
              onClick={() => setSelected(i)}>
              <span>{emoji}</span>
              <small>OUR MEMORY {i + 1}</small>
            </button>
          ))}
        </div>
        {selected !== null && (
          <div className="lightbox" onClick={() => setSelected(null)}>
            <button className="close-lightbox">×</button>
            <div className="lightbox-content">
              <span>{["🌷", "💞", "💍", "🌙"][selected]}</span>
              <p>One of my favourite moments with you ❤️</p>
            </div>
          </div>
        )}
      </section>

      <section className="promise-section">
        <p className="eyebrow">MY PROMISE TO YOU</p>
        <h2>Not just for today. For every tomorrow.</h2>
        <div className="promise-heart">♡</div>
        <button className="gold-btn" onClick={() => setPromise(!promise)}>
          {promise ? "MY PROMISE IS YOURS ♥" : "READ MY PROMISE"}
        </button>
        {promise && (
          <div className="promise-text">
            I promise to hold your hand in every season of life.
            To celebrate your happiness, understand your silence,
            respect your dreams and choose you, again and again.
            <br /><br />
            <strong>Always you. Always us. ❤️</strong>
          </div>
        )}
      </section>

      <section className="final-section">
        <div className="final-glow">∞</div>
        <p className="eyebrow">AND THIS IS ONLY THE BEGINNING</p>
        <h2>One soul. Two hearts.<br /><i>One forever.</i></h2>
        <p className="hero-names">Chirag <span>♥</span> Aashi</p>
        <button className="gold-btn" onClick={() => setShowSurprise(!showSurprise)}>
          {showSurprise ? "CLOSE MY SURPRISE" : "ONE LAST SURPRISE ✨"}
        </button>
        {showSurprise && (
          <div className="surprise-message">
            <span>🌹</span>
            <h3>You are my favourite part of every story.</h3>
            <p>And I can't wait to write all the remaining chapters with you.</p>
          </div>
        )}
        <footer>MADE WITH ALL MY LOVE · CHIRAG FOR AASHI ❤️</footer>
      </section>
    </main>
  );
}