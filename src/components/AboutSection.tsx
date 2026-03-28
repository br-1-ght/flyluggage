import { motion } from "framer-motion";
import { Shield, Truck, RefreshCw } from "lucide-react";
import aboutImg from "@/assets/product-checked.jpg";

const features = [
  { icon: Shield, title: "Premium Quality", desc: "Built with aerospace-grade polycarbonate for maximum durability." },
  { icon: Truck, title: "Nationwide Delivery", desc: "Fast, reliable delivery to your doorstep anywhere in the country." },
  { icon: RefreshCw, title: "Easy Returns", desc: "30-day hassle-free return policy on all products." },
];

const AboutSection = () => (
  <section id="about" className="py-24">
    <div className="container grid lg:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <img
          src={aboutImg}
          alt="Premium checked luggage"
          className="rounded-lg shadow-2xl w-full max-w-lg mx-auto"
          loading="lazy"
          width={800}
          height={800}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <p className="text-accent font-body text-sm tracking-[0.25em] uppercase mb-3">What We Do</p>
        <h2 className="text-3xl md:text-4xl font-display text-foreground mb-6 leading-tight">
          We Craft Luggage &<br />Create Travel Memories
        </h2>
        <p className="text-muted-foreground font-body leading-relaxed mb-8">
          Flyluggage has been redefining travel essentials with premium, stylish luggage designed for adventurers worldwide. Our products combine cutting-edge materials with timeless design, ensuring your journey is as memorable as your destination.
        </p>

        <div className="space-y-6">
          {features.map((f) => (
            <div key={f.title} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <f.icon className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="font-body font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
