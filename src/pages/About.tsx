import { Award, Users, ShoppingBag, Globe } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero image */}
      <div className="relative w-full h-72 md:h-[420px] overflow-hidden">
        <img
          src="/shop.png"
          alt="Shree Nidhi Sarees N Creations Store"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
        <div className="absolute bottom-6 left-0 right-0 text-center px-4">
          <p className="text-white/90 text-xs tracking-[0.4em] uppercase mb-1">Our Story</p>
          <h1 className="text-white text-2xl md:text-4xl font-bold tracking-widest drop-shadow-lg">
            ABOUT US
          </h1>
        </div>
      </div>

      {/* Stats strip */}
      <div className="border-y border-amber-100 bg-amber-50/40 py-6 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: <Award className="w-5 h-5 text-amber-500 mx-auto mb-1" />, value: "20+", label: "Years of Legacy" },
            { icon: <Users className="w-5 h-5 text-amber-500 mx-auto mb-1" />, value: "10,000+", label: "Happy Customers" },
            { icon: <ShoppingBag className="w-5 h-5 text-amber-500 mx-auto mb-1" />, value: "500+", label: "Designs Available" },
            { icon: <Globe className="w-5 h-5 text-amber-500 mx-auto mb-1" />, value: "Pan India", label: "Wholesale Reach" },
          ].map((stat, i) => (
            <div key={i}>
              {stat.icon}
              <p className="golden-title text-xl font-bold">{stat.value}</p>
              <p className="text-stone-400 text-xs tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-14">
        <div className="text-center mb-10">
          <p className="text-amber-500/70 text-xs tracking-[0.4em] uppercase mb-2">Who We Are</p>
          <h2 className="golden-title text-2xl md:text-3xl font-bold tracking-wider">Shree Nidhi Sarees N Creations</h2>
          <div className="divider-gold w-32 mx-auto mt-4" />
        </div>

        <div className="space-y-5 text-stone-500 leading-relaxed text-sm md:text-base">
          <p>
            Welcome to <span className="text-amber-700 font-semibold">Shree Nidhi Sarees N Creations</span> — a trusted name in ethnic fashion for over <span className="text-amber-700 font-semibold">20 years</span>. With a legacy built on quality, craftsmanship, and customer satisfaction, we are proud to have served more than <span className="text-amber-700 font-semibold">10,000 happy customers</span> over the years.
          </p>

          <div className="divider-gold my-6" />

          <p>
            We specialize in offering a wide range of <span className="text-amber-700 font-semibold">premium sarees</span> and <span className="text-amber-700 font-semibold">elegant lehengas</span> that blend traditional artistry with modern trends. From timeless classics to the latest designs, every piece in our collection is carefully curated to meet the diverse tastes of our customers.
          </p>

          <p>
            As <span className="text-amber-700 font-semibold">manufacturers and wholesalers</span> since the beginning, we have deep expertise in fabric selection, design, and production. This allows us to maintain consistent quality while offering competitive pricing to our customers and business partners.
          </p>

          <p>
            Now, taking a step forward, we are expanding our presence into the <span className="text-amber-700 font-semibold">online world</span> to make our beautiful collections accessible to customers everywhere. Our goal is to bring the same trust, quality, and personalized service from our store directly to your screen.
          </p>

          <div className="divider-gold my-6" />

          <p className="text-center italic text-amber-700/80 text-base md:text-lg font-semibold tracking-wide">
            "At Shree Nidhi Sarees N Creations, we don't just sell clothing — we create styles that celebrate tradition, elegance, and individuality."
          </p>
        </div>

        {/* Values */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            { title: "Quality First", desc: "Every piece is handpicked for fabric quality, finish, and design." },
            { title: "Trusted Legacy", desc: "20 years of trust with over 10,000 satisfied customers." },
            { title: "Best Pricing", desc: "Direct from manufacturers — no middlemen, fair prices always." },
          ].map((v, i) => (
            <div key={i} className="border border-amber-100 bg-amber-50/30 p-5 text-center rounded-sm shadow-sm">
              <h4 className="golden-title text-sm font-bold tracking-wider mb-2">{v.title}</h4>
              <p className="text-stone-400 text-xs leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
