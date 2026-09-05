import { useState, useEffect, useCallback } from "react";
import { ShoppingCart, Search, X, Menu, Home, Utensils, ShoppingBag, MapPin, ArrowRight, Phone } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { business } from "@/config/business";

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenCart?: () => void;
}

const Navbar = ({ searchQuery, onSearchChange, onOpenCart }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleSearchToggle = useCallback(() => {
    setSearchOpen((p) => {
      if (p) onSearchChange("");
      return !p;
    });
  }, [onSearchChange]);

  const handleCartClick = (e: React.MouseEvent) => {
    if (onOpenCart) {
      e.preventDefault();
      onOpenCart();
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-14 sm:h-16 flex items-center transition-all duration-300 ${
          scrolled || searchOpen || mobileMenuOpen
            ? "bg-[#0e0e0e] border-b border-white/10 shadow-xl"
            : "bg-gradient-to-b from-black/95 via-black/70 to-transparent"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-3.5 sm:px-6">
          {/* Brand: WONDERLAND BAR & GRILL */}
          <a
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 group"
          >
            <img
              src="/brand/wonderland-emblem-orange.png"
              alt="Wonderland Bar & Grill"
              className="h-8 sm:h-9 w-auto object-contain transition-transform group-hover:scale-105"
              width={36}
              height={36}
            />
            <div className="flex flex-col">
              <span className="font-display text-lg sm:text-2xl font-black tracking-[0.14em] gradient-gold-text whitespace-nowrap leading-none">
                WONDERLAND
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-[0.25em] text-white/70 leading-tight">
                BAR & GRILL
              </span>
            </div>
          </a>

          {/* Right Actions: Search, Cart, Menu */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {/* Search Toggle / Input */}
            <div className={`flex items-center transition-all duration-300 ${searchOpen ? "w-36 sm:w-60" : "w-7"}`}>
              {searchOpen && (
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search grill, burgers, drinks..."
                  className="w-full bg-[#181818] border border-primary/40 rounded-full px-3 py-1 text-xs font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                  autoFocus
                />
              )}
              <button
                onClick={handleSearchToggle}
                className="p-1 text-foreground/80 hover:text-primary transition-colors shrink-0"
                aria-label="Search"
              >
                {searchOpen ? <X size={18} /> : <Search size={18} />}
              </button>
            </div>

            {/* Cart Icon with Flame Badge */}
            <a
              href="#order"
              onClick={handleCartClick}
              className="relative p-1 text-foreground hover:text-primary transition-colors"
              aria-label={`Cart (${itemCount} items)`}
            >
              <ShoppingCart size={19} />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full gradient-gold text-primary-foreground text-[9px] font-bold flex items-center justify-center shadow-md animate-scale-in">
                  {itemCount}
                </span>
              )}
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-full text-foreground hover:text-primary bg-secondary/80 border border-white/10 hover:border-primary/40 transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {/* FULL-SCREEN BACKDROP OVERLAY (Prevents any visual bleed through) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-14 sm:top-16 z-40 bg-black/85 backdrop-blur-md transition-opacity duration-300 animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* SOLID, LUXURY OPAQUE MOBILE NAVIGATION PANEL */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation Menu"
          className="fixed top-14 sm:top-16 left-0 right-0 z-50 bg-[#111111] border-b border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.95)] px-4 sm:px-6 py-5 flex flex-col gap-2.5 animate-in slide-in-from-top-2 duration-200"
        >
          {/* Menu Link 1: Home */}
          <a
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between px-4 py-3 rounded-2xl bg-secondary/80 hover:bg-secondary border border-white/5 hover:border-primary/40 text-white transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-black/50 border border-white/5 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                <Home size={16} />
              </div>
              <span className="font-body text-xs font-bold uppercase tracking-wider text-white/90 group-hover:text-primary transition-colors">
                Home
              </span>
            </div>
            <ArrowRight size={14} className="text-white/30 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
          </a>

          {/* Menu Link 2: Digital Menu */}
          <a
            href="#menu"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between px-4 py-3 rounded-2xl bg-secondary/80 hover:bg-secondary border border-white/5 hover:border-primary/40 text-white transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-black/50 border border-white/5 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                <Utensils size={16} />
              </div>
              <span className="font-body text-xs font-bold uppercase tracking-wider text-white/90 group-hover:text-primary transition-colors">
                Digital Menu
              </span>
            </div>
            <ArrowRight size={14} className="text-white/30 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
          </a>

          {/* Menu Link 3: Cart & Checkout */}
          <a
            href="#order"
            onClick={(e) => {
              setMobileMenuOpen(false);
              handleCartClick(e);
            }}
            className="flex items-center justify-between px-4 py-3 rounded-2xl bg-secondary/80 hover:bg-secondary border border-white/5 hover:border-primary/40 text-white transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-black/50 border border-white/5 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                <ShoppingBag size={16} />
              </div>
              <span className="font-body text-xs font-bold uppercase tracking-wider text-white/90 group-hover:text-primary transition-colors">
                Cart & Checkout
              </span>
            </div>
            <div className="flex items-center gap-2">
              {itemCount > 0 && (
                <span className="gradient-gold text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {itemCount}
                </span>
              )}
              <ArrowRight size={14} className="text-white/30 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </div>
          </a>

          {/* Menu Link 4: Location & Contact */}
          <a
            href="#location"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between px-4 py-3 rounded-2xl bg-secondary/80 hover:bg-secondary border border-white/5 hover:border-primary/40 text-white transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-black/50 border border-white/5 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                <MapPin size={16} />
              </div>
              <span className="font-body text-xs font-bold uppercase tracking-wider text-white/90 group-hover:text-primary transition-colors">
                Location & Contact
              </span>
            </div>
            <ArrowRight size={14} className="text-white/30 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
          </a>

          {/* Bottom Quick Call Button */}
          <div className="pt-2">
            <a
              href={`tel:${business.contact.phone}`}
              className="w-full py-3 px-4 rounded-2xl bg-black/60 border border-primary/40 flex items-center justify-center gap-2 text-xs font-body font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-all shadow-md"
            >
              <Phone size={14} />
              <span>Call {business.contact.whatsappDisplay}</span>
            </a>
          </div>
        </nav>
      )}
    </>
  );
};

export default Navbar;
