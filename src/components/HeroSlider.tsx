import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "wouter";

const SLIDES = [
  {
    type: "image",
    src: "/shop.png",
    title: "Welcome to Our Store",
    subtitle: "Siddhivinayak Complex, Haldion Ka Rasta, Jaipur",
    tag: "Visit Us",
  },
  {
    type: "gradient",
    bg: "from-amber-950 via-amber-900 to-stone-900",
    pattern: "saree",
    title: "Premium Sarees",
    subtitle: "Banarasi • Kanjivaram • Georgette • Cotton • Chiffon",
    tag: "Collection",
  },
  {
    type: "gradient",
    bg: "from-stone-900 via-amber-950 to-amber-900",
    pattern: "lehenga",
    title: "Designer Lehengas",
    subtitle: "Bridal • Party Wear • Festival • Wedding",
    tag: "Collection",
  },
  {
    type: "gradient",
    bg: "from-amber-900 via-stone-900 to-amber-950",
    pattern: "wholesale",
    title: "Wholesale Available",
    subtitle: "Manufacturer & Wholesaler since 20+ years — Pan India supply",
    tag: "Business",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const go = useCallback((index: number) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((index + SLIDES.length) % SLIDES.length);
      setAnimating(false);
    }, 300);
  }, [animating]);

  useEffect(() => {
    const t = setInterval(() => go(current + 1), 4000);
    return () => clearInterval(t);
  }, [current, go]);

  const slide = SLIDES[current];

  return (
    <div className="relative w-full h-64 md:h-96 overflow-hidden select-none border-y border-amber-100">
      {/* Slide content */}
      <div className={`absolute inset-0 transition-opacity duration-500 ${animating ? "opacity-0" : "opacity-100"}`}>
        {slide.type === "image" ? (
          <>
            <img src={slide.src} alt={slide.title} className="w-full h-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          </>
        ) : (
          <>
            <div className={`w-full h-full bg-gradient-to-br ${slide.bg}`} />
            {/* Decorative pattern overlay */}
            <div className="absolute inset-0 opacity-10">
              {[...Array(20)].map((_, i) => (
                <div key={i} className="absolute rounded-full border border-amber-400"
                  style={{
                    width: `${30 + (i % 5) * 20}px`,
                    height: `${30 + (i % 5) * 20}px`,
                    left: `${(i * 17) % 100}%`,
                    top: `${(i * 23) % 100}%`,
                    transform: "translate(-50%,-50%)",
                  }}
                />
              ))}
            </div>
          </>
        )}

        {/* Text overlay */}
        <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16">
          <span className="text-amber-300 text-xs tracking-[0.4em] uppercase mb-2">{slide.tag}</span>
          <h3 className="text-white text-2xl md:text-4xl font-bold tracking-wider mb-2 drop-shadow-lg">
            {slide.title}
          </h3>
          <p className="text-white/75 text-xs md:text-sm tracking-wide max-w-md mb-5">{slide.subtitle}</p>
          <Link href="/gallery">
            <button className="self-start btn-golden text-white text-xs tracking-widest uppercase px-5 py-2.5 rounded-sm font-bold cursor-pointer">
              View Collection
            </button>
          </Link>
        </div>
      </div>

      {/* Prev / Next buttons */}
      <button
        onClick={() => go(current - 1)}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-1.5 rounded-full transition-colors cursor-pointer z-10"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => go(current + 1)}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-1.5 rounded-full transition-colors cursor-pointer z-10"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            className={`rounded-full transition-all duration-300 cursor-pointer ${
              i === current
                ? "bg-amber-400 w-6 h-2"
                : "bg-white/40 hover:bg-white/70 w-2 h-2"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
