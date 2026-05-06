import { useEffect, useRef, useState } from "react";

/* ─── Global styles + animations ─── */
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    @keyframes pulse-green {
      0%   { box-shadow: 0 0 0 0 rgba(37,211,102,0.6); }
      70%  { box-shadow: 0 0 0 16px rgba(37,211,102,0); }
      100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
    }
    @keyframes pulse-red {
      0%   { box-shadow: 0 0 0 0 rgba(230,57,70,0.6); }
      70%  { box-shadow: 0 0 0 16px rgba(230,57,70,0); }
      100% { box-shadow: 0 0 0 0 rgba(230,57,70,0); }
    }

    .fab-wa {
      animation: pulse-green 2.2s infinite;
      transition: transform 0.2s ease !important;
    }
    .fab-wa:hover  { transform: scale(1.13) !important; animation: none !important; box-shadow: 0 8px 24px rgba(37,211,102,0.5) !important; }
    .fab-wa:active { transform: scale(0.94) !important; }

    .fab-ph {
      animation: pulse-red 2.2s infinite 0.7s;
      transition: transform 0.2s ease !important;
    }
    .fab-ph:hover  { transform: scale(1.13) !important; animation: none !important; box-shadow: 0 8px 24px rgba(230,57,70,0.5) !important; }
    .fab-ph:active { transform: scale(0.94) !important; }

    .fab-tooltip {
      position: absolute;
      right: calc(100% + 12px);
      top: 50%;
      transform: translateY(-50%);
      background: #1a1a1a;
      color: #fff;
      font-family: 'Montserrat', sans-serif;
      font-size: 0.72rem;
      font-weight: 600;
      white-space: nowrap;
      padding: 6px 12px;
      border-radius: 6px;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.2s ease;
    }
    .fab-tooltip::after {
      content: '';
      position: absolute;
      left: 100%; top: 50%;
      transform: translateY(-50%);
      border: 6px solid transparent;
      border-left-color: #1a1a1a;
    }
    .fab-wa:hover .fab-tooltip,
    .fab-ph:hover .fab-tooltip { opacity: 1; }

    @media (max-width: 480px) {
      .fab-btn { width: 44px !important; height: 44px !important; border-radius: 8px 0 0 8px !important; }
      .fab-tooltip { display: none; }
    }
  `}</style>
);

/* ─── Step data ─── */
const STEPS = [
  {
    id: "01",
    title: "CONSULTATION",
    desc: "Come talk to us — it's free, and you'll leave with a clear picture of your dream home. ",
    icon: (
        <img
      src="/icons/consultation.gif"   // your image path
      alt="Consultation"
      style={{ width: 60, height: 60, objectFit: "contain" ,color:"#fff  " }}
    />
    ),
  },
  {
    id: "02",
    title: "SITE VISIT",
    desc: "We come to your place, have a look around, and understand your space — free of charge.",
    icon: (
         <img
      src="/icons/Site.gif"   // your image path
      alt="Site Visit"
      style={{ width: 60, height: 60, objectFit: "contain" ,color:"#fff  " }}
    />
    ),
  },
  {
    id: "03",
    title: "DESIGN",
    desc: "See your home before we even start building ,full 2D & 3D look, and we move only when you're happy with it.",
    icon: (
       <img
      src="/icons/Design.gif"   // your image path
      alt="Design"
      style={{ width: 60, height: 60, objectFit: "contain" ,color:"#fff  " }}
    />
    ),
  },
  {
    id: "04",
    title: "PRODUCTION",
    desc: "your furniture and fittings are built right at our own factory in Chennai, by our own people.",
    icon: (
         <img
      src="/icons/Factory.gif"   // your image path
      alt="Production"
      style={{ width: 60, height: 60, objectFit: "contain" ,color:"#fff  " }}
    />
    ),
  },
  {
    id: "05",
    title: "EXECUTION",
    desc: "We bring everything to your home and put it all together — our team handles it end to end, no stress on your side.",
    icon: (
       <img
      src="/icons/Execution.gif"   // your image path
      alt="Execution"
      style={{ width: 60, height: 60, objectFit: "contain" ,color:"#fff  " }}
    />
        
    ),
  },
  {
    id: "06",
    title: "KEY HANDOVER",
    desc: "Your dream home is ready. Walk in, take the keys, it's all yours.",
    icon: (
        <img
      src="/icons/Key.gif"   // your image path
      alt="Key Handover"
      style={{ width: 60, height: 60, objectFit: "contain" ,color:"#fff  " }}
    />
    ),
  },
];

/* ─── useInView ─── */
function useInView(rootMargin = "0px 0px -15% 0px") {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { rootMargin }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin]);
  return [ref, visible];
}

/* ─── Connector ─── */
function Connector({ active }) {
  return (
    <div style={{ width: 2, height: 100, background: "#E5E5E5", margin: "0 auto", position: "relative", overflow: "hidden", flexShrink: 0 }}>
      <div style={{
        position: "absolute", top: 0, left: 0, width: "100%",
        height: active ? "100%" : "0%",
        background: "#E76E00",
        transition: "height 0.8s cubic-bezier(0.4,0,0.2,1)",
      }} />
    </div>
  );
}

/* ─── Step ─── */
function Step({ step, isLast }) {
  const [ref, active] = useInView();
  const ORANGE = "#E76E00";
  const GREY_BORDER = "#D8D8D8";
  const GREY_TEXT = "#BBBBBB";
  return (
    <>
      <div ref={ref} style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <p style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.22em",
          color: active ? ORANGE : GREY_TEXT,
          marginBottom: 14, transition: "color 0.5s ease", userSelect: "none",
        }}>
          STEP {step.id}
        </p>

        <div style={{
          width: 96, height: 96, borderRadius: "50%",
          border: `3px solid ${active ? ORANGE : GREY_BORDER}`,
          background: active ? ORANGE : "#fff",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: active ? "#fff" : GREY_BORDER,
          transition: "all 0.55s cubic-bezier(0.4,0,0.2,1)",
          boxShadow: active ? "0 0 0 10px rgba(245,166,35,0.13)" : "none",
          flexShrink: 0,
        }}>
          {step.icon}
        </div>

        <div style={{ width: 2, height: 28, background: active ? ORANGE : GREY_BORDER, transition: "background 0.5s ease", margin: "0 auto" }} />

        <div style={{
          textAlign: "center", padding: "0 24px",
          opacity: active ? 1 : 0,
          transform: active ? "translateY(0px)" : "translateY(22px)",
          transition: "opacity 0.65s ease 0.18s, transform 0.65s ease 0.18s",
          pointerEvents: active ? "auto" : "none",
        }}>
          <h3 style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "1rem", fontWeight: 800, letterSpacing: "0.18em",
            color: "#1C1C1C", marginBottom: 10, textTransform: "uppercase",
          }}>{step.title}</h3>
          <p style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "0.67rem", fontWeight: 600, letterSpacing: "0.13em",
            color: "#9A9A9A", lineHeight: 1.75, textTransform: "uppercase",
            maxWidth: 260, margin: "0 auto",
          }}>{step.desc}</p>
        </div>
      </div>
      {!isLast && <Connector active={active} />}
    </>
  );
}

/* ─── WhatsApp SVG ─── */
const WhatsAppIcon = () => (
  <svg viewBox="0 0 32 32" style={{ width: 28, height: 28 }}>
    <path fill="#fff" d="M16 3C8.82 3 3 8.82 3 16c0 2.3.6 4.47 1.66 6.35L3 29l6.87-1.63A13 13 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3z" />
    <path fill="#25D366" d="M16 5.5A10.5 10.5 0 0 0 7.1 21.18l.23.37-1.36 4.97 5.1-1.34.36.21A10.5 10.5 0 1 0 16 5.5z" />
    <path fill="#fff" fillRule="evenodd" d="M12.4 10.5c-.26-.58-.53-.6-.78-.61l-.66-.01c-.23 0-.6.08-.91.42-.31.34-1.2 1.17-1.2 2.86s1.23 3.32 1.4 3.55c.17.23 2.38 3.77 5.84 5.14 2.89 1.14 3.47.91 4.1.85.63-.06 2.03-.83 2.32-1.63.29-.8.29-1.49.2-1.63-.08-.14-.31-.23-.65-.4s-2.03-1-2.34-1.12c-.32-.11-.55-.17-.78.17-.23.34-.9 1.12-1.1 1.35-.2.23-.4.26-.74.09-.34-.17-1.44-.53-2.74-1.69-1.01-.9-1.7-2.01-1.9-2.35-.2-.34-.02-.52.15-.69.16-.16.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.08-.17-.76-1.87-1.07-2.57z" />
  </svg>
);

/* ─── Phone SVG ─── */
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2"
    strokeLinecap="round" strokeLinejoin="round" style={{ width: 24, height: 24 }}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.07 6.07l.97-.96a2 2 0 0 1 2.11-.45c.9.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

/* ─── Floating Buttons ─── */
function FloatingButtons({ whatsappNumber = "919876543210", phoneNumber = "+919876543210" }) {
  return (
    <div
      className="fab-container"
      style={{
        position: "fixed",
        right: 0,
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        zIndex: 9999,
      }}
    >
      {/* WhatsApp button */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fab-wa fab-btn"
        aria-label="Chat on WhatsApp"
        style={{
          width: 54, height: 54, borderRadius: "8px 0 0 8px",
          background: "#25D366",
          display: "flex", alignItems: "center", justifyContent: "center",
          textDecoration: "none", cursor: "pointer", position: "relative",
        }}
      >
        <WhatsAppIcon />
        <span className="fab-tooltip">Chat on WhatsApp</span>
      </a>

      {/* Phone button */}
      <a
        href={`tel:${phoneNumber}`}
        className="fab-ph fab-btn"
        aria-label="Call us"
        style={{
          width: 54, height: 54, borderRadius: "8px 0 0 8px",
          background: "#E63946",
          display: "flex", alignItems: "center", justifyContent: "center",
          textDecoration: "none", cursor: "pointer", position: "relative",
        }}
      >
        <PhoneIcon />
        <span className="fab-tooltip">Call Us</span>
      </a>
    </div>
  );
}

/* ─── Main Export ─── */
export default function Process() {
  return (
    <div style={{ background: "#fff", minHeight: "100vh", fontFamily: "'Montserrat', sans-serif" }}>
      <FontLink />

      {/* 
        Replace these with your actual contact details:
        whatsappNumber → country code + number, no + or spaces e.g. "919876543210"
        phoneNumber    → any format for tel: link e.g. "+919876543210"
      */}
      <FloatingButtons
        whatsappNumber="919445803939"
        phoneNumber="+919445803939"
      />

      {/* Heading */}
      <div style={{ textAlign: "center", padding: "64px 20px 48px" }}>
        <h2 style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: "clamp(1.5rem, 5vw, 2rem)",
          fontWeight: 800, color: "#1C1C1C",
          letterSpacing: "-0.01em", display: "inline",
        }}>
          Our <span style={{ color: "#E67E00" }}>Process</span>{" "}
          <span style={{ fontSize: "1.1rem" }}>🔗</span>
        </h2>
        <div style={{ width: 52, height: 3, background: "#E67E00", borderRadius: 2, margin: "14px auto 0" }} />
      </div>

      {/* Steps */}
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        maxWidth: 480, margin: "0 auto", padding: "0 20px 120px",
      }}>
        {STEPS.map((step, i) => (
          <Step key={step.id} step={step} isLast={i === STEPS.length - 1} />
        ))}
      </div>
    </div>
  );
}
