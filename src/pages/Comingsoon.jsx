import React, { useEffect, useRef } from "react";
import logo from "../assets/அணிவகம்.png";

export default function ComingSoon() {
  const dotsRef = useRef(null);

  useEffect(() => {
    const dots = dotsRef.current?.querySelectorAll(".pulse-dot");
    if (!dots) return;
    dots.forEach((dot, i) => {
      dot.style.animationDelay = `${i * 0.4}s`;
    });
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Poppins:wght@300;400;500;600&display=swap');

        *, *::before, *::after {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --crimson-deep:  #1A0000;
          --crimson-dark:  #6B0000;
          --crimson-mid:   #7A0000;
          --crimson-rich:  #910000;
          --gold:          #D4A24C;
          --gold-light:    #E8BF78;
          --gold-pale:     #F4E7C1;
          --ivory:         #FDFAF4;
          --white-glass:   rgba(255,255,255,0.07);
          --gold-glass:    rgba(212,162,76,0.18);
          --gold-border:   rgba(212,162,76,0.30);
        }

        body {
          background: var(--crimson-mid);
          font-family: 'Poppins', sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        /* ── PAGE WRAPPER ── */
        .cs-page {
          min-height: 100vh;
          background: linear-gradient(145deg, #3A0000 0%, #7A0000 40%, #910000 70%, #5C0000 100%);
          display: grid;
          grid-template-rows: 1fr auto;
          position: relative;
          overflow: hidden;
        }

        /* Ambient texture orbs */
        .cs-page::before,
        .cs-page::after {
          content: '';
          position: fixed;
          border-radius: 50%;
          pointer-events: none;
        }
        .cs-page::before {
          width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(212,162,76,0.12) 0%, transparent 70%);
          top: -180px; right: -180px;
        }
        .cs-page::after {
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(212,162,76,0.08) 0%, transparent 70%);
          bottom: -160px; left: -160px;
        }

        /* ── MAIN GRID ── */
        .cs-main {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          min-height: calc(100vh - 72px);
          position: relative;
          z-index: 1;
        }

        /* ── GOLD RULE ── */
        .cs-divider {
          position: absolute;
          left: 41.5%;
          top: 8%;
          bottom: 8%;
          width: 1px;
          background: linear-gradient(to bottom, transparent, var(--gold), var(--gold), transparent);
          opacity: 0.45;
        }

        /* ── LEFT PANEL ── */
        .cs-left {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 60px 48px 60px 60px;
          text-align: center;
          gap: 28px;
        }

        .cs-logo-wrap {
          position: relative;
          display: inline-block;
          animation: logoEntrance 1s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .cs-logo {
          width: 280px;
          max-width: 288%;
          filter: drop-shadow(0 8px 32px rgba(212,162,76,0.45)) drop-shadow(0 2px 10px rgba(0,0,0,0.6));
          display: block;
          animation: logoFloat 5s ease-in-out infinite;
        }

        /* Gold ring accent around logo */
        .cs-logo-wrap::after {
          content: '';
          position: absolute;
          inset: -18px;
          border-radius: 50%;
          border: 1px solid rgba(212,162,76,0.30);
          pointer-events: none;
          animation: ringPulse 3s ease-in-out infinite;
        }

        /* Second outer ring */
        .cs-logo-wrap::before {
          content: '';
          position: absolute;
          inset: -34px;
          border-radius: 50%;
          border: 1px solid rgba(212,162,76,0.12);
          pointer-events: none;
          animation: ringPulse 3s ease-in-out infinite 0.6s;
        }

        @keyframes logoEntrance {
          0%   { opacity: 0; transform: translateY(24px) scale(0.9); }
          100% { opacity: 1; transform: translateY(0)    scale(1);   }
        }

        @keyframes logoFloat {
          0%, 100% { transform: translateY(0px);   }
          50%       { transform: translateY(-10px); }
        }

        @keyframes ringPulse {
          0%, 100% { opacity: 0.5; transform: scale(1);    }
          50%       { opacity: 1;   transform: scale(1.04); }
        }

        @keyframes fadeUp {
          0%   { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0);    }
        }

        .cs-brand {
          display: flex;
          flex-direction: column;
          gap: 6px;
          animation: fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both;
        }

        .cs-brand-name {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--gold);
          letter-spacing: 0.22em;
          text-transform: uppercase;
          line-height: 1.2;
        }

        .cs-brand-sub {
          font-size: 0.7rem;
          font-weight: 400;
          color: var(--gold-pale);
          letter-spacing: 0.35em;
          text-transform: uppercase;
          opacity: 0.8;
        }

        /* Decorative gold line */
        .cs-ornament {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--gold);
          opacity: 0.6;
          animation: fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.5s both;
        }
        .cs-ornament span {
          height: 1px;
          width: 36px;
          background: var(--gold);
          opacity: 0.6;
          display: block;
        }
        .cs-ornament-diamond {
          width: 6px; height: 6px;
          background: var(--gold);
          transform: rotate(45deg);
          flex-shrink: 0;
        }

        .cs-tagline {
          font-size: 0.75rem;
          color: var(--gold-pale);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          line-height: 2;
          opacity: 0.85;
          animation: fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.65s both;
        }

        /* Pulse dots */
        .cs-status {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 22px;
          border: 1px solid var(--gold-border);
          border-radius: 100px;
          background: var(--gold-glass);
          backdrop-filter: blur(10px);
          animation: fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.8s both;
        }
        .cs-status-text {
          font-size: 0.72rem;
          font-weight: 500;
          color: var(--gold);
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }
        .pulse-dots {
          display: flex;
          gap: 5px;
        }
        .pulse-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--gold);
          animation: pulseDot 1.5s ease-in-out infinite;
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 0.25; transform: scale(0.8); }
          50%       { opacity: 1;    transform: scale(1.2); }
        }

        /* ── RIGHT PANEL ── */
        .cs-right {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 60px 60px 60px 72px;
          gap: 32px;
        }

        .cs-eyebrow {
          font-size: 0.7rem;
          font-weight: 500;
          color: var(--gold);
          letter-spacing: 0.3em;
          text-transform: uppercase;
          opacity: 0.9;
          animation: fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.4s both;
        }

        .cs-headline {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.8rem, 5vw, 4.2rem);
          font-weight: 900;
          color: var(--ivory);
          line-height: 1.05;
          letter-spacing: -0.01em;
          animation: fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.55s both;
        }
        .cs-headline em {
          font-style: italic;
          color: var(--gold);
        }

        .cs-body-text {
          display: flex;
          flex-direction: column;
          gap: 14px;
          animation: fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.7s both;
        }
        .cs-body-text p {
          font-size: 0.95rem;
          color: var(--gold-pale);
          line-height: 1.85;
          opacity: 0.9;
          max-width: 420px;
        }
        .cs-body-text strong {
          color: var(--gold-light);
          font-weight: 600;
        }

        /* Feature list */
        .cs-features {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-top: 4px;
          animation: fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.85s both;
        }
        .cs-feature {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }
        .cs-feature-icon {
          width: 28px; height: 28px;
          border: 1px solid var(--gold-border);
          border-radius: 6px;
          background: var(--gold-glass);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          flex-shrink: 0;
          margin-top: 1px;
        }
        .cs-feature-text strong {
          display: block;
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--gold-pale);
          letter-spacing: 0.05em;
          margin-bottom: 2px;
        }
        .cs-feature-text span {
          font-size: 0.75rem;
          color: var(--gold-pale);
          opacity: 0.65;
          line-height: 1.5;
        }

        /* CTA badge */
        .cs-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 30px;
          background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 60%, var(--gold) 100%);
          color: var(--crimson-deep);
          font-weight: 700;
          font-size: 0.82rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          border-radius: 4px;
          width: fit-content;
          box-shadow: 0 4px 24px rgba(212,162,76,0.3), inset 0 1px 0 rgba(255,255,255,0.25);
          position: relative;
          overflow: hidden;
          animation: fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) 1s both;
        }
        .cs-badge::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%);
          animation: shimmer 3s ease-in-out infinite;
        }
        @keyframes shimmer {
          0%   { transform: translateX(-100%); }
          60%, 100% { transform: translateX(200%); }
        }
        .cs-badge-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: var(--crimson-mid);
          animation: pulseDot 1.5s ease-in-out infinite;
        }

        /* ── FOOTER BAR ── */
        .cs-footer {
          position: relative;
          z-index: 1;
          border-top: 1px solid rgba(212,162,76,0.15);
          background: rgba(0,0,0,0.2);
          backdrop-filter: blur(8px);
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 60px;
          gap: 12px;
          flex-wrap: wrap;
        }
        .cs-footer-note {
          font-size: 0.72rem;
          color: var(--gold-pale);
          opacity: 0.65;
          line-height: 1.6;
        }
        .cs-footer-note span {
          color: var(--gold);
          font-weight: 600;
          opacity: 1;
        }
        .cs-footer-copy {
          font-size: 0.72rem;
          color: var(--gold-pale);
          opacity: 0.5;
          letter-spacing: 0.05em;
          white-space: nowrap;
        }

        /* ── TABLET ── */
        @media (max-width: 900px) {
          .cs-main {
            grid-template-columns: 1fr;
            grid-template-rows: auto auto;
          }
          .cs-divider { display: none; }

          .cs-left {
            padding: 56px 36px 36px;
            border-bottom: 1px solid rgba(212,162,76,0.18);
          }
          .cs-logo { width: 220px; }
          .cs-brand-name { font-size: 1.3rem; }

          .cs-right {
            padding: 40px 36px 56px;
          }

          .cs-footer {
            padding: 16px 36px;
            flex-direction: column;
            text-align: center;
            gap: 6px;
          }
        }

        /* ── MOBILE ── */
        @media (max-width: 480px) {
          .cs-left {
            padding: 44px 24px 32px;
            gap: 22px;
          }
          .cs-logo { width: 180px; }
          .cs-brand-name { font-size: 1.1rem; letter-spacing: 0.15em; }

          .cs-right {
            padding: 32px 24px 48px;
            gap: 24px;
          }
          .cs-headline {
            font-size: 2.4rem;
          }
          .cs-body-text p { font-size: 0.88rem; }

          .cs-badge {
            width: 100%;
            justify-content: center;
          }
          .cs-footer {
            padding: 14px 24px;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .pulse-dot, .cs-badge::before, .cs-badge-dot { animation: none; }
          .cs-logo { animation: none; }
          .cs-logo-wrap { animation: none; }
          .cs-logo-wrap::before, .cs-logo-wrap::after { animation: none; }
        }
      `}</style>

      <div className="cs-page">

        {/* ── MAIN CONTENT GRID ── */}
        <div className="cs-main">

          {/* Gold vertical rule */}
          <div className="cs-divider" />

          {/* ── LEFT: Brand Identity ── */}
          <div className="cs-left">

            <div className="cs-logo-wrap">
              <img src={logo} alt="ANIVAGAM ATELIER" className="cs-logo" />
            </div>

            <div className="cs-brand">
              <div className="cs-brand-name">Anivagam Atelier</div>
              <div className="cs-brand-sub">Est. 2026 · Tamil Nadu</div>
            </div>

            <div className="cs-ornament">
              <span />
              <div className="cs-ornament-diamond" />
              <span />
            </div>

            <div className="cs-tagline">
              Premium Fashion<br />
              Timeless Elegance<br />
              Crafted for You
            </div>

            <div className="cs-status">
              <div className="pulse-dots" ref={dotsRef}>
                <div className="pulse-dot" />
                <div className="pulse-dot" />
                <div className="pulse-dot" />
              </div>
              <span className="cs-status-text">In Development</span>
            </div>

          </div>

          {/* ── RIGHT: Message ── */}
          <div className="cs-right">

            <div className="cs-eyebrow">Coming Soon</div>

            <h1 className="cs-headline">
              Something<br /><em>Beautiful</em><br />Is Being Made
            </h1>

            <div className="cs-body-text">
              <p>
                Welcome to <strong>ANIVAGAM ATELIER</strong> — where every stitch
                tells a story. We are crafting a premium online shopping experience
                worthy of our collections.
              </p>
              <p>
                Our official website is in active development and will launch
                very soon.
              </p>
            </div>

            <div className="cs-features">
              <div className="cs-feature">
                <div className="cs-feature-icon">✦</div>
                <div className="cs-feature-text">
                  <strong>Curated Collections</strong>
                  <span>Handpicked, seasonally inspired fashion</span>
                </div>
              </div>
              <div className="cs-feature">
                <div className="cs-feature-icon">⊡</div>
                <div className="cs-feature-text">
                  <strong>Secure Shopping</strong>
                  <span>Safe, seamless checkout experience</span>
                </div>
              </div>
              <div className="cs-feature">
                <div className="cs-feature-icon">◈</div>
                <div className="cs-feature-text">
                  <strong>Bespoke Elegance</strong>
                  <span>Crafted to reflect your individuality</span>
                </div>
              </div>
            </div>

            <div className="cs-badge">
              <div className="cs-badge-dot" />
              Under Development
            </div>

          </div>
        </div>

        {/* ── FOOTER ── */}
        <footer className="cs-footer">
          <div className="cs-footer-note">
            Preview deployment on <span>Vercel</span> — not the official production website.
            Intended for development &amp; testing only.
          </div>
          <div className="cs-footer-copy">
            © 2026 ANIVAGAM ATELIER. All Rights Reserved.
          </div>
        </footer>

      </div>
    </>
  );
}