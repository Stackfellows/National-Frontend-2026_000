import React from "react";
import { useInView } from "react-intersection-observer";

const TextReveal = ({ text }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const words = text.split(" ");

  return (
    <span ref={ref} className="text-reveal-container">
      {words.map((word, index) => (
        <span
          key={index}
          className={`reveal-word ${inView ? "visible" : ""}`}
          style={{
            transitionDelay: `${index * 100}ms`,
            transitionDuration: "800ms",
          }}
        >
          {word}&nbsp;
        </span>
      ))}

      <style jsx>{`
        .text-reveal-container {
          display: inline; /* Heading ke flow ko kharab nahi karega */
          margin: 0;
          padding: 0;
        }

        .reveal-word {
          display: inline-block;
          opacity: 0;
          transform: translateY(10px);
          transition: all cubic-bezier(0.2, 0.6, 0.3, 1);
          /* Force parent color */
          color: inherit !important;
          text-decoration: inherit;
        }

        .reveal-word.visible {
          /* Animation ke baad text bilkul solid nazar aayega */
          opacity: 1 !important;
          transform: translateY(0);
          color: inherit !important;
          filter: brightness(
            1
          ); /* Kisi bhi kism ki dimming ko khatam karne ke liye */
        }
      `}</style>
    </span>
  );
};

export default TextReveal;
