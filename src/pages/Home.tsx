import { Link } from "wouter";
import { Star, ShoppingBag, Camera, Gem } from "lucide-react";
import HeroSlider from "@/components/HeroSlider";

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[82vh] flex flex-col items-center justify-center text-center px-4 bg-hero">
        {/* Subtle gold dots */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(18)].map((_, i) => (
            <div key={i} className="absolute rounded-full bg-amber-400/20"
              style={{
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 3}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 4}s`,
              }}
            />
          ))}
        </div>

        {/* Ornament */}
        <div className="ornament-reveal flex items-center gap-3 mb-8">
          <div className="w-24 md:w-36 h-px bg-gradient-to-r from-transparent to-amber-400/60" />
          <Star className="w-4 h-4 text-amber-400 float-effect" />
          <Gem className="w-3 h-3 text-amber-500/70" />
          <Star className="w-4 h-4 text-amber-400 float-effect" style={{ animationDelay: "1.5s" }} />
          <div className="w-24 md:w-36 h-px bg-gradient-to-l from-transparent to-amber-400/60" />
        </div>

        {/* Title */}
        <div className="mb-6">
          <h1 className="hero-title-1 text-4xl md:text-6xl lg:text-7xl font-bold tracking-widest leading-tight">
            SHREE NIDHI
          </h1>
          <h2 className="hero-title-2 text-3xl md:text-5xl lg:text-6xl font-bold tracking-[0.25em] mt-1">
            SAREES N CREATIONS
          </h2>
        </div>

        <div className="fade-in-up divider-gold w-40 md:w-64 my-5" style={{ animationDelay: "1s" }} />
        <p className="fade-in-up text-amber-700/80 text-sm md:text-base tracking-[0.25em] uppercase mb-2" style={{ animationDelay: "1.1s" }}>
          Elegance in Every Thread
        </p>
        <p className="fade-in-up text-stone-400 text-xs md:text-sm tracking-wider" style={{ animationDelay: "1.2s" }}>
          Jaipur's Finest Sarees &amp; Lehengas
        </p>
        <div className="fade-in-up divider-gold w-40 md:w-64 my-5" style={{ animationDelay: "1.3s" }} />

        <div className="fade-in-up flex flex-col sm:flex-row gap-4 mt-4" style={{ animationDelay: "1.4s" }}>
          <Link href="/gallery">
            <button className="btn-golden px-8 py-3 text-white font-bold text-sm tracking-widest uppercase rounded-sm glow-card cursor-pointer">
              View Collection
            </button>
          </Link>
          <Link href="/contact">
            <button className="border border-amber-300 text-amber-700 bg-white px-8 py-3 text-sm tracking-widest uppercase rounded-sm hover:bg-amber-50 hover:border-amber-500 transition-all duration-300 cursor-pointer">
              Contact Us
            </button>
          </Link>
        </div>
      </section>

      {/* Sliding showcase */}
      <HeroSlider />

      {/* Features */}
      <section className="py-16 px-4 bg-section">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-amber-600/70 text-xs tracking-[0.4em] uppercase mb-2">What We Offer</p>
            <h3 className="golden-title text-2xl md:text-3xl font-bold tracking-wider">Curated Collections</h3>
            <div className="divider-gold w-28 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <ShoppingBag className="w-7 h-7" />,
                title: "Premium Sarees",
                desc: "Handpicked sarees in silk, cotton, georgette and more — crafted for every occasion.",
              },
              {
                icon: <Gem className="w-7 h-7" />,
                title: "Designer Lehengas",
                desc: "Exquisite lehengas with intricate embroidery and rich fabrics for every celebration.",
              },
              {
                icon: <Camera className="w-7 h-7" />,
                title: "Photo Gallery",
                desc: "Browse our latest collection. Like, share and enquire about your favourite pieces.",
              },
            ].map((item, i) => (
              <div key={i}
                className="border border-amber-100 bg-white p-6 text-center hover:border-amber-300 hover:shadow-md transition-all duration-400 group shadow-sm rounded-sm">
                <div className="text-amber-500 flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h4 className="golden-title text-base font-bold tracking-wider mb-3">{item.title}</h4>
                <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact strip */}
      <section className="py-10 px-4 border-y border-amber-100 bg-white">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-amber-500/70 text-xs tracking-widest uppercase mb-1">Location</p>
            <p className="text-stone-600 text-sm">Haldion Ka Rasta, Johri Bazar, Jaipur</p>
          </div>
          <div>
            <p className="text-amber-500/70 text-xs tracking-widest uppercase mb-1">Proprietors</p>
            <p className="text-stone-600 text-sm">Brajesh, Sumit &amp; Rajesh Khandelwal</p>
          </div>
          <div>
            <p className="text-amber-500/70 text-xs tracking-widest uppercase mb-1">Call Us</p>
            <div className="flex justify-center gap-3 text-sm text-stone-600">
              <a href="tel:+918890749227" className="hover:text-amber-700 transition-colors">88907 49227</a>
              <span className="text-amber-300">|</span>
              <a href="tel:+919950248824" className="hover:text-amber-700 transition-colors">9950248824</a>
              <span className="text-amber-300">|</span>
              <a href="tel:+919828554894" className="hover:text-amber-700 transition-colors">98285 54894</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
