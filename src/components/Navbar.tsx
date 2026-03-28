import { useState } from "react";
import { ShoppingBag, Heart, Menu, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import logo from "@/assets/flyluggage-logo.png";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Shop", href: "#products" },
  { label: "Collections", href: "#products" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, favs, setCartOpen, setFavsOpen } = useStore();

  return (
    <>
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <a href="#" className="flex items-center gap-2">
            <img src={logo} alt="Flyluggage" className="h-8 md:h-10 w-auto" />
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-foreground hover:text-accent transition-colors tracking-wide uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {/* Desktop only cart/fav icons */}
            <button onClick={() => setFavsOpen(true)} className="hidden md:block text-foreground hover:text-accent transition-colors relative">
              <Heart className="h-5 w-5" />
              <span className="absolute -top-1.5 -right-1.5 bg-accent text-accent-foreground text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">{favs.length}</span>
            </button>
            <button onClick={() => setCartOpen(true)} className="hidden md:block text-foreground hover:text-accent transition-colors relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1.5 -right-1.5 bg-accent text-accent-foreground text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">{cartCount}</span>
            </button>
            <button
              className="lg:hidden text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-background border-t border-border pb-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block px-6 py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors uppercase tracking-wide"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Mobile floating FAB - bottom right vertical */}
      <div className="md:hidden fixed bottom-6 right-4 z-50 flex flex-col gap-3">
        <button
          onClick={() => setFavsOpen(true)}
          className="relative w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:bg-navy-light transition-colors"
        >
          <Heart className="h-5 w-5" />
          {favs.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center">{favs.length}</span>
          )}
        </button>
        <button
          onClick={() => setCartOpen(true)}
          className="relative w-12 h-12 rounded-full bg-accent text-accent-foreground shadow-lg flex items-center justify-center hover:bg-gold-light transition-colors"
        >
          <ShoppingBag className="h-5 w-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center">{cartCount}</span>
          )}
        </button>
      </div>
    </>
  );
};

export default Navbar;
