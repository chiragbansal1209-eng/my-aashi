import React from 'react';
import { useEffect, useState } from "react";
import "./Recap.css";

const scenes = [
  {
    date: "2026",
    heading: "A YEAR TO REMEMBER",
    caption: "Some years are special. Some people make them unforgettable.",
    image: "/memories/p11.jpeg",
    layout: "cover",
  },
  {
    date: "08 SEPTEMBER 2026",
    heading: "THE DAY WE MET",
    caption:
      "One meeting. One conversation. One ice cream. And a beautiful story quietly began.",
    image: "/memories/photo10.jpg",
    layout: "photo",
  },
  {
    date: "08 NOVEMBER 2026",
    heading: "TWO MONTHS OF US",
    caption:
      "From strangers to someone special. Every conversation became a favourite memory.",
    image: "/memories/photo2.jpg",
    layout: "photo",
  },
  {
    date: "13 DECEMBER 2026",
    heading: "A PROMISE OF FOREVER",
    caption:
      "Two hearts, two families and a beautiful promise to walk together.",
    image: "/memories/propose1.jpg",
    layout: "photo",
  },
  {
    date: "LITTLE THINGS, BIG FEELINGS",
    heading: "OUR FAVOURITE MEMORIES",
    caption:
      "The smiles, the silly moments, the pictures and everything in between.",
    image: "/memories/propose2.jpg",
    layout: "photo",
  },
  {
    date: "A NEW CHAPTER",
    heading: "THE BEST IS YET TO COME",
    caption:
      "2026 brought us closer. Now, we are ready to begin our forever.",
    image: "/memories/p7.jpeg",
    layout: "photo",
  },
  {
    date: "13 December 2026",
    heading: "OUR FOREVER BEGINS",
    caption:
      "Chirag & Ayushi. Not just a beautiful ending to a year, but the beginning of a lifetime.",
    image: "/memories/p1.jpeg",
    layout: "final",
  },
];

const DURATION = 6500;

export default function Recap() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (paused || finished) return;

    setProgress(0);
    const started = Date.now();

    const progressTimer = setInterval(() => {
      setProgress(
        Math.min(100, ((Date.now() - started) / DURATION) * 100)
      );
    }, 50);

    const sceneTimer = setTimeout(() => {
      if (index === scenes.length - 1) {
        setFinished(true);
      } else {
        setIndex((current) => current + 1);
      }
    }, DURATION);

    return () => {
      clearInterval(progressTimer);
      clearTimeout(sceneTimer);
    };
  }, [index, paused, finished]);

  const replay = () => {
    setIndex(0);
    setProgress(0);
    setPaused(false);
    setFinished(false);
  };

  const current = scenes[index];

  return (
    <main className="recap">
      <div className="film-grain" />

      <div className="top-bar">
        <div className="monogram">C <span>♥</span> A</div>
        <div className="scene-count">
          {String(index + 1).padStart(2, "0")} / {scenes.length}
        </div>
      </div>

      <div className="progress-track">
        {scenes.map((scene, i) => (
          <div className="progress-segment" key={scene.heading}>
            <div
              className="progress-fill"
              style={{
                width:
                  i < index
                    ? "100%"
                    : i === index
                    ? `${progress}%`
                    : "0%",
              }}
            />
          </div>
        ))}
      </div>

      {!finished ? (
        <section
          className={`scene ${current.layout}`}
          key={index}
        >
          <div
            className="scene-background"
            style={{
              backgroundImage: `url("${current.image}")`,
            }}
          />

          <div className="scene-shade" />

          <div className="scene-content">
            {index === 0 && (
              <div className="intro-heart">♥</div>
            )}

            <span className="scene-date">{current.date}</span>

            <h1>{current.heading}</h1>

            <div className="gold-line" />

            <p>{current.caption}</p>

            {index === 0 && (
              <div className="names">
                CHIRAG <span>&</span> AYUSHI
              </div>
            )}

            {index === scenes.length - 1 && (
              <div className="forever">
                C <span>♥</span> A
              </div>
            )}
          </div>

          <div className="scene-footer">
            A YEAR OF LOVE • 2026
          </div>
        </section>
      ) : (
        <section className="ending">
          <div className="ending-glow" />
          <div className="ending-content">
            <span className="scene-date">OUR STORY CONTINUES</span>
            <div className="ending-heart">♥</div>
            <h1>Thank You,<br />2026.</h1>
            <p>
              For the memories, the smiles and the beautiful
              beginning of our forever.
            </p>
            <h2>Chirag <span>&</span> Ayushi</h2>
            <div className="gold-line" />
            <span className="end-caption">
              FOREVER STARTS WITH US
            </span>
            <button onClick={replay}>↻ WATCH AGAIN</button>
          </div>
        </section>
      )}

      <button
        className="pause-button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Resume recap" : "Pause recap"}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
    </main>
  );
}