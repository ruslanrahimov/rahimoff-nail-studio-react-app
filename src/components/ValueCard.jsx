import { useEffect, useRef, useState } from "react";

const ValueCard = ({ title, backgroundImage, children, index }) => {
  const cardRef = useRef(null);
  const innerRef = useRef(null);
  const imgWrapRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "-50px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Subtle parallax effect on scroll without triggering React state re-renders
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;
    let inRange = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        inRange = entry.isIntersecting;
      },
      { rootMargin: "200px 0px" }
    );

    if (cardRef.current) io.observe(cardRef.current);

    const handleScroll = () => {
      if (!inRange || ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const el = cardRef.current;
        if (el && innerRef.current && imgWrapRef.current) {
          const rect = el.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          const elementCenter = rect.top + rect.height / 2;
          const progress = Math.max(-1, Math.min(1, 1 - elementCenter / windowHeight));
          const offset = progress * 24;
          innerRef.current.style.transform = `translateY(${offset}px)`;
          imgWrapRef.current.style.transform = `scale(1.15) translateY(${offset * -0.3}px)`;
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const cascadeDelay = index * 0.15;
  const initialY = 60;
  const initialRotate = index % 2 === 0 ? -3 : 3;

  return (
    <div
      ref={cardRef}
      className="value-card-wrapper"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? "translateY(0) scale(1) rotate(0deg)"
          : `translateY(${initialY}px) scale(0.92) rotate(${initialRotate}deg)`,
        transition: `opacity 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${cascadeDelay}s, transform 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${cascadeDelay}s`,
      }}
    >
      <div ref={innerRef} className="value-card">
        <div ref={imgWrapRef} className="value-card__image-container">
          <div
            className="value-card__image"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
          <div className="value-card__overlay" />
        </div>

        <div className="value-card__content">
          <div className="value-card__number" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </div>
          <h3 className="value-card__title">{title}</h3>
          <p className="value-card__text">{children}</p>
        </div>

        <div className="value-card__accent" aria-hidden="true" />
      </div>
    </div>
  );
};

export default ValueCard;
