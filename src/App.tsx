import { useState } from "react";

interface CardData {
  name: string;
  title: string;
  email: string;
  phone: string;
  website: string;
  github: string;
}

interface ContactRowProps {
  label: string;
  value: string;
}

interface CornerMarkProps {
  position: "tl" | "br";
}

const cardData: CardData = {
  name: "Emmanuel Ochaje",
  title: "Frontend Developer",
  email: "adocheofficial@gmail.com",
  phone: "+234 815 449 8483",
  website: "emmanuelochaje.vercel.app",
  github: "EmmanuelOchaje",
};

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@300;400;500&display=swap');

  .card-scene {
    width: 420px;
    height: 240px;
    perspective: 1000px;
    cursor: pointer;
  }

  .card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .card-scene:hover .card-inner,
  .card-inner.flipped {
    transform: rotateY(180deg);
  }

  .card-face {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    border-radius: 14px;
    overflow: hidden;
  }

  .card-front {
    background: #111111;
    border: 1px solid #2a2a2a;
    box-shadow: 0 30px 80px rgba(0,0,0,0.9), inset 0 1px 0 #333;
  }

  .card-back {
    background: #0d0d0d;
    border: 1px solid #222;
    transform: rotateY(180deg);
    box-shadow: 0 30px 80px rgba(0,0,0,0.9);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .noise-overlay {
    position: absolute;
    inset: 0;
    opacity: 0.03;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    background-size: 200px 200px;
    pointer-events: none;
  }

  .diagonal-line {
    position: absolute;
    top: 0;
    right: 0;
    width: 200px;
    height: 100%;
    background: linear-gradient(135deg, transparent 40%, #1a1a1a 40%, #1a1a1a 60%, transparent 60%);
    opacity: 0.6;
  }

  .corner-tl {
    position: absolute;
    width: 40px;
    height: 40px;
    top: 16px;
    left: 16px;
    border-top: 1px solid #444;
    border-left: 1px solid #444;
  }

  .corner-br {
    position: absolute;
    width: 40px;
    height: 40px;
    bottom: 16px;
    right: 16px;
    border-bottom: 1px solid #333;
    border-right: 1px solid #333;
  }

  .dot-grid {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 120px;
    height: 80px;
    opacity: 0.12;
    background-image: radial-gradient(circle, #666 1px, transparent 1px);
    background-size: 10px 10px;
  }

  .back-monogram {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 7rem;
    color: #2b2b2b;
    letter-spacing: -0.02em;
    position: relative;
  }

  .back-monogram::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    color: transparent;
    -webkit-text-stroke: 1px #2d2d2d;
  }

  .back-tagline {
    position: absolute;
    bottom: 24px;
    left: 0;
    right: 0;
    text-align: center;
    font-family: 'DM Mono', monospace;
    font-size: 0.5rem;
    letter-spacing: 0.4em;
    color: white;
    text-transform: uppercase;
  }

  .hint {
    font-family: 'DM Mono', monospace;
    font-size: 0.65rem;
    color: #797979;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    animation: pulse 2.5s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 0.4; }
    50% { opacity: 1; }
  }
`;

const CornerMark = ({ position }: CornerMarkProps) => (
  <div className={position === "tl" ? "corner-tl" : "corner-br"} />
);

const ContactRow = ({ label, value }: ContactRowProps) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "8px",
      marginBottom: "6px",
    }}
  >
    <span
      style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: "0.5rem",
        color: "#3a3a3a",
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        width: "44px",
      }}
    >
      {label}
    </span>
    <span
      style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: "0.6rem",
        color: "#d4d4d4",
        letterSpacing: "0.05em",
      }}
    >
      {value}
    </span>
  </div>
);

export default function App() {
  const [flipped, setFlipped] = useState<boolean>(false);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Courier New', monospace",
        flexDirection: "column",
        gap: "2rem",
      }}
    >
      <style>{styles}</style>

      <div className="card-scene" onClick={() => setFlipped((prev) => !prev)}>
        <div className={`card-inner ${flipped ? "flipped" : ""}`}>
          {/* FRONT */}
          <div className="card-face card-front">
            <div className="noise-overlay" />
            <div className="diagonal-line" />
            <div className="dot-grid" />
            <CornerMark position="tl" />
            <CornerMark position="br" />

            <div
              style={{ padding: "28px 32px", position: "relative", zIndex: 1 }}
            >
              <div
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "2.6rem",
                  letterSpacing: "0.12em",
                  color: "#d4d4d4",
                  lineHeight: 1,
                  textShadow: "0 2px 20px rgba(255,255,255,0.05)",
                }}
              >
                {cardData.name}
              </div>

              <div
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.62rem",
                  letterSpacing: "0.3em",
                  color: "white",
                  textTransform: "uppercase",
                  marginTop: "6px",
                }}
              >
                {cardData.title}
              </div>

              <div
                style={{
                  width: "100%",
                  height: "1px",
                  background:
                    "linear-gradient(90deg, transparent, #333, transparent)",
                  margin: "16px 0",
                }}
              />

              <ContactRow label="email" value={cardData.email} />
              <ContactRow label="tel" value={cardData.phone} />
              <ContactRow label="web" value={cardData.website} />
              <ContactRow label="github" value={`/${cardData.github}`} />
            </div>
          </div>

          {/* BACK */}
          <div className="card-face card-back">
            <div className="noise-overlay" />
            <CornerMark position="tl" />
            <CornerMark position="br" />
            <div className="back-monogram" data-text="EO">
              EO
            </div>
            <div className="back-tagline">
              Building the web · One component at a time
            </div>
          </div>
        </div>
      </div>

      <div className="hint">hover or click to flip</div>
    </div>
  );
}
