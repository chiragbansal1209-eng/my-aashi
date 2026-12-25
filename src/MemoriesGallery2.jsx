
import React, { useState } from "react";
import "./MemoriesGallery.css";

const photos = [
  {
    src: "/images/p1.jpeg",
    caption: "Our Beautiful Beginning ❤️",
  },
  {
    src: "/images/p13.jpeg",
    caption: "A Moment to Remember 🌹",
  },
  {
    src: "/images/p3.jpeg",
    caption: "My Favourite Smile 💗",
  },
  {
    src: "/images/p4.jpeg",
    caption: "Forever Together ❤️",
  },
  {
    src: "/images/p5.jpeg",
    caption: "Little Moments, Big Memories",
  },
  {
    src: "/images/p6.jpeg",
    caption: "You & Me Forever 💕",
  },
  {
    src: "/images/p7.jpeg",
    caption: "Our Beautiful Beginning ❤️",
  },
  {
    src: "/images/p8.jpeg",
    caption: "A Moment to Remember 🌹",
  },
  {
    src: "/images/p9.jpeg",
    caption: "My Favourite Smile 💗",
  },
  {
    src: "/images/p10.jpeg",
    caption: "Forever Together ❤️",
  },
  {
    src: "/images/p11.jpeg",
    caption: "Little Moments, Big Memories",
  },
  {
    src: "/images/p12.jpeg",
    caption: "You & Me Forever 💕",
  },
  {
    src: "/images/p13.jpeg",
    caption: "Forever Together ❤️",
  },
  {
    src: "/images/p14.jpeg",
    caption: "Little Moments, Big Memories",
  },
  {
    src: "/images/p15.jpeg",
    caption: "You & Me Forever 💕",
  }
  ,
  {
    src: "/images/p16.jpeg",
    caption: "You & Me Forever 💕",
  }
];

export default function MemoriesGallery2() {
  const [selected, setSelected] = useState(null);

  const previousPhoto = () => {
    setSelected((prev) =>
      prev === 0 ? photos.length - 1 : prev - 1
    );
  };

  const nextPhoto = () => {
    setSelected((prev) =>
      prev === photos.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="gallery-section" id="gallery">

      <div className="gallery-heading">
        <span>♥ OUR SPECIAL MOMENTS ♥</span>
        <h2>Our Memories</h2>
        <p>
          Every picture has a story, and every story
          reminds me of you. ❤️
        </p>
      </div>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <div
            className="gallery-card"
            key={index}
            onClick={() => setSelected(index)}
          >
            <img
              src={photo.src}
              alt={photo.caption}
              loading="lazy"
            />

            <div className="gallery-overlay">
              <span>♡</span>
              <p>{photo.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {selected !== null && (
        <div
          className="lightbox"
          onClick={() => setSelected(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelected(null)}
          >
            ×
          </button>

          <button
            className="lightbox-arrow left"
            onClick={(e) => {
              e.stopPropagation();
              previousPhoto();
            }}
          >
            ❮
          </button>

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[selected].src}
              alt={photos[selected].caption}
            />
            <p>{photos[selected].caption}</p>
            <span>
              {selected + 1} / {photos.length}
            </span>
          </div>

          <button
            className="lightbox-arrow right"
            onClick={(e) => {
              e.stopPropagation();
              nextPhoto();
            }}
          >
            ❯
          </button>
        </div>
      )}

    </section>
  );
}
