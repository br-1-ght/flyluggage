import { Plane } from "lucide-react";

const TopBar = () => (
  <div className="bg-primary py-2 px-4 overflow-hidden">
    <div className="container flex items-center justify-between text-primary-foreground text-sm font-body">
      <p className="flex items-center gap-2 whitespace-nowrap animate-[marquee_12s_linear_infinite] md:animate-none text-xs md:text-sm">
        <Plane className="h-3.5 w-3.5 flex-shrink-0" />
        Welcome to Flyluggage — Travel in Style ✈️
      </p>
      <div className="hidden md:flex items-center gap-6">
        <a href="#about" className="hover:text-gold transition-colors">About</a>
        <a href="#faq" className="hover:text-gold transition-colors">FAQ</a>
        <a href="#contact" className="hover:text-gold transition-colors">Contact Us</a>
      </div>
    </div>
  </div>
);

export default TopBar;
