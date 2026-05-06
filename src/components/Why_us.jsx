import { useEffect, useRef, useState } from "react";

const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    @keyframes floatUp {
      0%, 100% { transform: translateY(0px); }
      50%       { transform: translateY(-9px); }
    }
    @keyframes iconBounceIn {
      0%   { opacity: 0; transform: scale(0.4) translateY(16px); }
      65%  { opacity: 1; transform: scale(1.18) translateY(-4px); }
      100% { opacity: 1; transform: scale(1) translateY(0px); }
    }
    @keyframes textFadeUp {
      from { opacity: 0; transform: translateY(22px); }
      to   { opacity: 1; transform: translateY(0);    }
    }

    .feat-icon { opacity: 0; }
    .feat-icon.in {
      animation:
        iconBounceIn 0.55s cubic-bezier(0.34,1.56,0.64,1) forwards,
        floatUp 3.2s ease-in-out infinite 0.6s;
    }
    .feat-title { opacity: 0; transform: translateY(22px); }
    .feat-title.in { animation: textFadeUp 0.5s ease forwards; }
    .feat-desc  { opacity: 0; transform: translateY(22px); }
    .feat-desc.in  { animation: textFadeUp 0.5s ease forwards; }

    @media (max-width: 560px) {
      .why-grid  { gap: 40px 20px !important; }
      .feat-title { font-size: 0.88rem !important; }
      .feat-desc  { font-size: 0.72rem !important; }
    }
    @media (max-width: 340px) {
      .why-grid { grid-template-columns: 1fr !important; }
    }
  `}</style>
);

/* ── Icons ── */
const AwardIcon = () => (
   <img
      src="/icons/time delivary.gif"   // your image path
      alt="Expert Local Team"
      style={{ width: 100, height: 100, objectFit: "contain" ,color:"#fff  " }}
    />
);

const TeamIcon = () => (
   <img
      src="/icons/team (edite).gif"   // your image path
      alt="Quality Assured"
      style={{ width: 100, height: 100, objectFit: "contain" ,color:"#fff  " }}
    />
);

const QualityIcon = () => (
   <img
      src="/icons/hidden cost.gif"   // your image path
      alt="Timely Delivery"
      style={{ width: 100, height: 100, objectFit: "contain" ,color:"#fff  " }}
    />
);

const DeliveryIcon = () => (
  <img
      src="/icons/multiple locations.gif"   // your image path
      alt="No Hidden Costs"
      style={{ width: 100, height: 100, objectFit: "contain" ,color:"#fff  " }}
    />
);

const LocationIcon = () => (
 <img
      src="/icons/support.gif"   // your image path
      alt="Multiple Locations"
      style={{ width: 100, height: 100, objectFit: "contain" ,color:"#fff  " }}
    />
);

const SupportIcon = () => (
  <img
      src="/icons/quality.gif"   // your image path
      alt="Consultation"
      style={{ width: 100, height: 100, objectFit: "contain" ,color:"#fff  " }}
    />
);

const FEATURES = [
  { Icon: AwardIcon,   title: "Award Winning",      desc: "Recognized as Chennai's leading interior design firm for 3 consecutive years" },
  { Icon: TeamIcon,    title: "Expert Local Team",  desc: "50+ certified designers with deep knowledge of Chennai's architecture, trends, and lifestyle needs." },
  { Icon: QualityIcon, title: "Quality Assured",    desc: "10-year warranty on all materials and workmanship for lasting peace of mind." },
  { Icon: DeliveryIcon,title: "Timely Delivery",    desc: "Interiors completed within 45 days* and 99% delivered on schedule across Chennai." },
  { Icon: LocationIcon,title: "Multiple Locations", desc: "Visit us at any of our 2 experience centres in Chennai and connect with the one closest to you." },
  { Icon: SupportIcon, title: "Seamless Support",   desc: "From concept to completion and beyond, we ensure you always have expert help." },
];

function Why_us({ feature, delay }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.18 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ display: "flex", flexDirection: "column" }}>
      <div
        className={`feat-icon${visible ? " in" : ""}`}
        style={{ marginBottom: 14, width: "fit-content", animationDelay: `${delay}ms` }}
      >
        <feature.Icon />
      </div>
      <h3
        className={`feat-title${visible ? " in" : ""}`}
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: "1rem", fontWeight: 800,
          color: "#1A1A1A", lineHeight: 1.3, marginBottom: 8,
          animationDelay: `${delay + 180}ms`,
        }}
      >
        {feature.title}
      </h3>
      <p
        className={`feat-desc${visible ? " in" : ""}`}
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: "0.78rem", fontWeight: 500,
          color: "#6A6A6A", lineHeight: 1.75,
          animationDelay: `${delay + 300}ms`,
        }}
      >
        {feature.desc}
      </p>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <div style={{
      background: "#F2EDE8",
      minHeight: "100vh",
      padding: "64px 28px 80px",
    }}>
      <Styles />
      <div
        className="why-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "52px 36px",
          maxWidth: 760,
          margin: "0 auto",
        }}
      >
        {FEATURES.map((f, i) => (
          <Why_us key={i} feature={f} delay={Math.floor(i / 2) * 150} />
        ))}
      </div>
    </div>
  );
}
