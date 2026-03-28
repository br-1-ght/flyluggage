import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import productCarryon from "@/assets/product-carryon.jpg";
import productMedium from "@/assets/product-medium.jpg";
import productSet from "@/assets/product-set.jpg";
import productWeekender from "@/assets/product-weekender.jpg";
import productOlive from "@/assets/product-olive.jpg";
import productChecked from "@/assets/product-checked.jpg";

type Product = {
  id: number;
  name: string;
  price: string;
  oldPrice?: string;
  image: string;
  category: string;
  specs: string;
};

const products: Product[] = [
  { id: 1, name: "SkyVault Carry-On", price: "₦85,000", oldPrice: "₦110,000", image: productCarryon, category: "Carry-On", specs: "20\" · 3.2kg · TSA Lock" },
  { id: 2, name: "Voyager Medium", price: "₦125,000", image: productMedium, category: "Medium", specs: "24\" · 4.1kg · Expandable" },
  { id: 3, name: "Elite 3-Piece Set", price: "₦280,000", oldPrice: "₦350,000", image: productSet, category: "Sets", specs: "20\"+24\"+28\" · Rose Gold" },
  { id: 4, name: "Heritage Weekender", price: "₦65,000", image: productWeekender, category: "Bags", specs: "Leather & Canvas · 35L" },
  { id: 5, name: "Explorer Pro Set", price: "₦310,000", image: productOlive, category: "Sets", specs: "4-Piece · Olive Green" },
  { id: 6, name: "Titan Checked Duo", price: "₦195,000", image: productChecked, category: "Large", specs: "28\"+24\" · Charcoal" },
];

const categories = ["All", "Carry-On", "Medium", "Large", "Sets", "Bags"];

const ProductsSection = () => {
  const [active, setActive] = useState("All");
  const { addToCart, toggleFav, isFav } = useStore();
  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <section id="products" className="py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <p className="text-accent font-body text-sm tracking-[0.25em] uppercase mb-3">Our Products</p>
          <h2 className="text-3xl md:text-4xl font-display text-foreground">Shop Our Collections</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-sm text-sm font-body font-medium uppercase tracking-wider transition-colors ${
                active === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent/10 hover:text-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filtered.map((product) => (
              <div key={product.id} className="group bg-background rounded-lg overflow-hidden border border-border hover:shadow-xl transition-shadow duration-300">
                <div className="relative overflow-hidden aspect-square bg-muted">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    width={800}
                    height={800}
                  />
                  <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => toggleFav({ id: product.id, name: product.name, price: product.price, image: product.image })}
                      className={`backdrop-blur-sm p-2 rounded-full transition-colors ${
                        isFav(product.id)
                          ? "bg-accent text-accent-foreground"
                          : "bg-background/90 hover:bg-accent hover:text-accent-foreground"
                      }`}
                    >
                      <Heart className="h-4 w-4" fill={isFav(product.id) ? "currentColor" : "none"} />
                    </button>
                    <button
                      onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, image: product.image })}
                      className="bg-background/90 backdrop-blur-sm p-2 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      <ShoppingBag className="h-4 w-4" />
                    </button>
                  </div>
                  {product.oldPrice && (
                    <span className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-sm">
                      SALE
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <p className="text-xs text-muted-foreground font-body uppercase tracking-wider mb-1">{product.specs}</p>
                  <h3 className="font-display text-lg text-foreground mb-2">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="font-body font-bold text-foreground">{product.price}</span>
                    {product.oldPrice && (
                      <span className="text-sm text-muted-foreground line-through">{product.oldPrice}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProductsSection;
