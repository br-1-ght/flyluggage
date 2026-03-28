import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-luggage.jpg";

const HeroSection = () => (
  <section className="relative h-[85vh] min-h-[600px] overflow-hidden">
    <img
      src={heroImg}
      alt="Premium luggage collection"
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={1080}
    />
    <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/60 to-transparent" />

    <div className="relative container h-full flex items-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="max-w-xl"
      >
        <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-4">
          New Collection 2026
        </p>
        <h1 className="font-display text-5xl md:text-7xl text-primary-foreground leading-tight mb-6">
          Travel in
          <br />
          <span className="text-gold italic">Style</span>
        </h1>
        <p className="text-primary-foreground/80 font-body text-lg mb-8 max-w-md">
          Premium hardshell luggage designed for the modern traveler. Lightweight, durable, and undeniably elegant.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#products"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-3.5 font-body font-semibold text-sm uppercase tracking-wider hover:bg-gold-light transition-colors rounded-sm"
          >
            Shop Now <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 border-2 border-primary-foreground/40 text-primary-foreground px-8 py-3.5 font-body font-semibold text-sm uppercase tracking-wider hover:border-gold hover:text-gold transition-colors rounded-sm"
          >
            Learn More
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
