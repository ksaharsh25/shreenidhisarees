import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, MapPin, User, Search } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [location] = useLocation();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to gallery with search param
      window.location.href = `/gallery?search=${encodeURIComponent(searchQuery.trim())}`;
    }
    setSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <>
      {/* Top info bar */}
      <div className="border-b border-amber-100 px-4 py-2 hidden md:block bg-amber-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-stone-500">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-amber-600" />
              Haldion Ka Rasta, Johri Bazar, Jaipur
            </span>
            <span className="flex items-center gap-1.5">
              <User className="w-3 h-3 text-amber-600" />
              Brajesh, Sumit &amp; Rajesh Khandelwal
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+918890749227" className="flex items-center gap-1.5 hover:text-amber-700 transition-colors">
              <Phone className="w-3 h-3 text-amber-600" />
              +91 88907 49227
            </a>
            <span className="text-amber-200">|</span>
            <a href="tel:+919950248824" className="flex items-center gap-1.5 hover:text-amber-700 transition-colors">
              <Phone className="w-3 h-3 text-amber-600" />
              +91 9950248824
            </a>
            <span className="text-amber-200">|</span>
            <a href="tel:+919828554894" className="flex items-center gap-1.5 hover:text-amber-700 transition-colors">
              <Phone className="w-3 h-3 text-amber-600" />
              +91 98285 54894
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="border-b border-amber-100 sticky top-0 z-50 bg-white"
           style={{ boxShadow: "0 1px 12px rgba(212,175,55,.10)" }}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <Link href="/">
            <div className="cursor-pointer flex-shrink-0">
              <h1 className="golden-title text-lg md:text-2xl font-bold tracking-widest leading-tight">
                SHREE NIDHI SAREES
              </h1>
              <p className="colour-title text-sm md:text-base font-semibold tracking-[0.3em] -mt-1">
                N CREATIONS
              </p>
            </div>
          </Link>

          {/* Search bar — expands inline on desktop */}
          <div className="hidden md:flex flex-1 max-w-xs justify-center">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex w-full">
                <input
                  autoFocus
                  type="text"
                  placeholder="Search sarees, lehengas…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 text-sm px-3 py-1.5 border border-amber-300 focus:outline-none focus:border-amber-500 rounded-l-sm bg-white text-stone-600 placeholder:text-stone-300"
                />
                <button type="submit"
                  className="btn-golden text-white px-3 py-1.5 rounded-r-sm cursor-pointer">
                  <Search className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <button onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 text-stone-400 hover:text-amber-600 text-sm border border-amber-100 hover:border-amber-300 px-4 py-1.5 rounded-sm transition-all duration-200 bg-white cursor-pointer">
                <Search className="w-4 h-4" />
                <span className="text-xs tracking-wider">Search collection…</span>
              </button>
            )}
          </div>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className={`text-sm font-medium tracking-widest uppercase transition-all duration-300 cursor-pointer pb-1 ${
                  location === link.href
                    ? "text-amber-700 border-b border-amber-500"
                    : "text-stone-400 hover:text-amber-600"
                }`}>
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Mobile: search icon + hamburger */}
          <div className="md:hidden flex items-center gap-3">
            <button onClick={() => setSearchOpen(!searchOpen)}
              className="text-amber-600 hover:text-amber-800 transition-colors cursor-pointer">
              <Search className="w-5 h-5" />
            </button>
            <button className="text-amber-600 hover:text-amber-800 transition-colors cursor-pointer"
                    onClick={() => setOpen(!open)}>
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        {searchOpen && (
          <div className="md:hidden border-t border-amber-100 px-4 py-3 bg-white">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                autoFocus
                type="text"
                placeholder="Search sarees, lehengas…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 text-sm px-3 py-2 border border-amber-200 focus:outline-none focus:border-amber-500 rounded-sm bg-white text-stone-600 placeholder:text-stone-300"
              />
              <button type="submit" className="btn-golden text-white px-4 py-2 rounded-sm cursor-pointer text-xs font-bold tracking-wider">
                Go
              </button>
            </form>
          </div>
        )}

        {open && (
          <div className="md:hidden border-t border-amber-100 px-4 py-4 space-y-4 bg-white">
            <div className="text-xs text-stone-500 space-y-1.5 pb-3 border-b border-amber-100">
              <p className="flex items-center gap-2"><MapPin className="w-3 h-3 text-amber-600" /> Haldion Ka Rasta, Johri Bazar, Jaipur</p>
              <p className="flex items-center gap-2"><User className="w-3 h-3 text-amber-600" /> Brajesh, Sumit &amp; Rajesh Khandelwal</p>
              <a href="tel:+918890749227" className="flex items-center gap-2 hover:text-amber-700"><Phone className="w-3 h-3 text-amber-600" /> +91 88907 49227</a>
              <a href="tel:+919950248824" className="flex items-center gap-2 hover:text-amber-700"><Phone className="w-3 h-3 text-amber-600" /> +91 9950248824</a>
              <a href="tel:+919828554894" className="flex items-center gap-2 hover:text-amber-700"><Phone className="w-3 h-3 text-amber-600" /> +91 98285 54894</a>
            </div>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className={`block text-sm font-medium tracking-widest uppercase py-2 cursor-pointer ${
                  location === link.href ? "text-amber-700" : "text-stone-400"
                }`} onClick={() => setOpen(false)}>
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}
