import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import img1 from "../assets/image1.webp"
import img2 from "../assets/image2.webp"
import img3 from "../assets/image3.webp"
import img4 from "../assets/image4.webp"
import img5 from "../assets/image5.webp"

const slides = [
  {
    image: img1,
    title: "Best Interior Designers in Chennai",
    desc: "We don't just design spaces — we create homes you'll be proud of, every single day."
  },
  {
    image: img2,
    title: "500+ Successfully Completed Projects",
    desc: "From cozy 2BHKs to luxury villas — every project we touch, we finish with pride."
  },
  {
    image: img3,
    title: "60+ Expert Interior Professionals",
    desc: "A dedicated team of designers, craftsmen and planners — all working under one roof, just for you."
  },
    {
    image: img4,
    title: "Our Own Factory, Right Here in Chennai",
    desc: "Every piece of furniture is built by our own team — no outsourcing, no compromise on quality."
  },
    {
    image: img5,
    title: "Your Dream Home, Delivered on Time",
    desc: "We plan it, we build it, we hand it over — on schedule and exactly as you imagined."
  }
];

function Hero() {
  const [index, setIndex] = useState(0);
  const [displayIndex, setDisplayIndex] = useState(0);

  useEffect(() => {
  const interval = setInterval(() => {

    // trigger slide
    setIndex((prev) => {
      const next = (prev + 1) % slides.length;

      // 🔥 delay text update until slide finishes
      setTimeout(() => {
        setDisplayIndex(next);
      }, 400); // match animation duration

      return next;
    });

  }, 4000);

  return () => clearInterval(interval);
}, []);

  return (
    <section className="hero">
    

      {/* IMAGE */}
      <div className="hero-slider">
        <AnimatePresence>
          <motion.img
            key={slides[index].image}
            src={slides[index].image}
            className="hero-image"
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{
              duration: 1.4,
              ease: [0.6, 0.01, 0.05, 0.95]
            }}
          />
        </AnimatePresence>
      </div>
      
      <div className="overlay"></div>
      <div className="hero-shade"></div>


      {/* TEXT BLOCK */}
     <div className="hero-content">
  <div className="text-mask">
    <motion.div
      key={displayIndex}
      className="hero-text"
      initial={{ x: 150, opacity: 0 }}
      animate={{ x: 0, opacity: 1   }}
      transition={{
        duration: 1.2,
        ease: [0.6, 0.01, 0.05, 0.95]
      }}
    >
      <h1>{slides[displayIndex].title}</h1>
      <p>{slides[displayIndex].desc}</p>
      <button className="hero-btn" onClick={() => window.open("https://www.venusinterior.in/")}>Explore</button>
    </motion.div>
  </div>
</div>
    </section>
  );
}

export default Hero;