import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { gsap } from "gsap";
import "./HeroMasters.css";

const baseUrl = import.meta.env.BASE_URL;
const wpChatLink = import.meta.env.PUBLIC_WP_CHAT_LINK;

const HeroMasters = () => {
  const heroRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ease = "power3.out";
      const tl = gsap.timeline({ defaults: { ease } });

      tl.fromTo(
        imageRef.current,
        { scale: 1.04 },
        { scale: 1, duration: 1.1 }
      )
        .fromTo(
          ".hero-m-coupon",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.8"
        )
        .fromTo(
          [".hero-m-label", ".hero-m-desc"],
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
          "-=0.5"
        )
        .fromTo(
          ".hero-m-actions > *",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 },
          "-=0.3"
        )
        .fromTo(
          ".hero-m-stats",
          { opacity: 0 },
          { opacity: 1, duration: 0.45 },
          "-=0.2"
        );
    }, heroRef);

    return () => mm.revert();
  }, []);

  return (
    <section ref={heroRef} className="hero-masters">
      <div className="hero-m-image-col">
        <img
          ref={imageRef}
          src={`${baseUrl}discount-cover.webp`}
          alt="Rahimoff Nail Studio manikür ve tırnak tasarımı"
          width="1200"
          height="1500"
          fetchPriority="high"
          decoding="async"
          className="hero-m-image"
        />
      </div>

      <div className="hero-m-coupon" role="note">
        <div className="hero-m-coupon-body">
          <span className="hero-m-coupon-tag">Rahimoff Standartları</span>
          <div className="hero-m-coupon-headline">
            <span className="hero-m-coupon-title">
              Özenli hazırlık, hizmetin bir parçası
            </span>
          </div>
          <p className="hero-m-coupon-text">
            Tırnak uzatma ve kalıcı oje yenileme işlemlerimizde, önceki malzemenin
            nazikçe temizlenmesi ve tırnak plağının hazırlanması hizmet sürecimize
            dahildir.
          </p>
        </div>
        <div className="hero-m-coupon-stub" aria-hidden="true">
          <span className="hero-m-coupon-notch hero-m-coupon-notch--top" />
          <span className="hero-m-coupon-notch hero-m-coupon-notch--bottom" />
          <span className="hero-m-coupon-stub-text">STANDART</span>
        </div>
      </div>

      <div className="hero-m-content">
        <span className="hero-m-label">NAIL STUDIO · ISPARTA</span>

        <h1 className="hero-m-title">
          Tırnaklarınız, bir <em>sanat eseri</em>.
        </h1>

        <p className="hero-m-desc">
          Isparta&apos;nın merkezinde, steril ekipman ve sekiz yılı aşkın ustalıkla
          manikür, pedikür ve protez tırnak bakımı.
        </p>

        <div className="hero-m-actions">
          <a
            href={wpChatLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-m-btn hero-m-btn--primary"
          >
            Randevu Al <span aria-hidden="true">↗</span>
          </a>
          <Link to="/services" className="hero-m-btn hero-m-btn--ghost">
            Hizmetlerimiz
          </Link>
        </div>

        <ul className="hero-m-stats" role="list" aria-label="Stüdyo öne çıkanları">
          <li>
            <strong>8+</strong> yıl tecrübe
          </li>
          <li>
            <strong>2000+</strong> mutlu misafir
          </li>
          <li>
            <strong>%100</strong> steril ekipman
          </li>
        </ul>
      </div>
    </section>
  );
};

export default HeroMasters;
