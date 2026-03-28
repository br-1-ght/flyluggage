import { Plane, Instagram, Twitter, Facebook } from "lucide-react";
import logo from "@/assets/flyluggage-logo.png";

const Footer = () => (
  <footer id="contact" className="bg-primary text-primary-foreground pt-16 pb-8">
    <div className="container">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="md:col-span-1">
          <img src={logo} alt="Flyluggage" className="h-10 mb-4 brightness-200 invert" />
          <p className="text-sm text-primary-foreground/60 font-body leading-relaxed">
            Premium travel luggage crafted for the modern explorer. Nationwide delivery across the country.
          </p>
          <div className="flex gap-3 mt-6">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-body font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/60 font-body">
            {["Home", "Shop", "About Us", "Contact"].map((l) => (
              <li key={l}><a href="#" className="hover:text-gold transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-body font-semibold text-sm uppercase tracking-wider mb-4">Customer Service</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/60 font-body">
            {["Order Tracking", "Shipping & Returns", "FAQ", "Size Guide"].map((l) => (
              <li key={l}><a href="#" className="hover:text-gold transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-body font-semibold text-sm uppercase tracking-wider mb-4">Contact Info</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/60 font-body">
            <li className="flex items-center gap-2"><Plane className="h-3.5 w-3.5 text-gold" /> hello@flyluggage.com</li>
            <li>+234 800 FLY BAGS</li>
            <li>Lagos, Nigeria</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 pt-6 text-center text-xs text-primary-foreground/40 font-body">
        © {new Date().getFullYear()} Flyluggage. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
