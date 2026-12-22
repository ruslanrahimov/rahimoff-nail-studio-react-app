import { brandsData } from "../../data/brandsData.js";
import { useEffect, useRef } from "react";
import "./Brands.css";

const Brands = () => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const rafRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const currentTransformRef = useRef(0);

  // Duplicate brands for seamless infinite scroll
  const duplicatedBrands = [...brandsData, ...brandsData, ...brandsData];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;
    let isVisible = false;
    let speedMultiplier = -50;

    const updateSpeedMultiplier = () => {
      const width = window.innerWidth;
      if (width <= 480) speedMultiplier = -120;
      else if (width <= 768) speedMultiplier = -85;
      else if (width <= 1024) speedMultiplier = -65;
      else speedMultiplier = -50;
    };

    updateSpeedMultiplier();

    const updateScrollProgress = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementHeight = rect.height;

      const startScroll = rect.top - windowHeight;
      const totalScroll = windowHeight + elementHeight;
      const currentScroll = -startScroll;

      const progress = Math.max(0, Math.min(1, currentScroll / totalScroll));
      scrollProgressRef.current = progress;
    };

    const animate = () => {
      if (!isVisible) {
        rafRef.current = null;
        return;
      }
      if (trackRef.current) {
        const targetTransform = scrollProgressRef.current * speedMultiplier;
        const delta = targetTransform - currentTransformRef.current;
        currentTransformRef.current += delta * 0.08;
        trackRef.current.style.transform = `translateX(${currentTransformRef.current}%)`;

        if (Math.abs(delta) > 0.01) {
          rafRef.current = requestAnimationFrame(animate);
        } else {
          rafRef.current = null;
        }
      } else {
        rafRef.current = null;
      }
    };

    const scheduleAnimate = () => {
      if (isVisible && !rafRef.current) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    const handleScroll = () => {
      if (!isVisible || ticking) return;
      ticking = true;
      updateScrollProgress();
      scheduleAnimate();
      requestAnimationFrame(() => {
        ticking = false;
      });
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          updateScrollProgress();
          scheduleAnimate();
        }
      },
      { rootMargin: "150px 0px" }
    );

    if (containerRef.current) io.observe(containerRef.current);

    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleResize = () => {
      updateSpeedMultiplier();
      if (isVisible) {
        updateScrollProgress();
        scheduleAnimate();
      }
    };
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <div className="brands-parallax-container" ref={containerRef}>
      <div className="brands-parallax-track" ref={trackRef}>
        {duplicatedBrands.map((data, index) => (
          <div
            key={`${data.id}-${index}`}
            className="brand-parallax-item"
            style={{
              animationDelay: `${index * 0.08}s`
            }}
          >
            <div className="brand-card">
              <div className="brand-card-inner">
                <img
                  src={data.image}
                  alt={data.name}
                  className="brand-image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brands;
