import { Truck, Shield, Headphones, CreditCard } from "lucide-react";

const items = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over ₦100,000" },
  { icon: Shield, title: "2 Year Warranty", desc: "On all luggage products" },
  { icon: Headphones, title: "24/7 Support", desc: "Dedicated customer care" },
  { icon: CreditCard, title: "Secure Payment", desc: "100% secure checkout" },
];

const FeaturesBar = () => (
  <section className="py-16 bg-primary">
    <div className="container grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {items.map((item) => (
        <div key={item.title} className="flex items-center gap-4 text-primary-foreground">
          <div className="flex-shrink-0 w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center">
            <item.icon className="h-6 w-6 text-gold" />
          </div>
          <div>
            <h4 className="font-body font-semibold text-sm">{item.title}</h4>
            <p className="text-xs text-primary-foreground/60">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default FeaturesBar;
