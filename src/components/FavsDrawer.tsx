import { X, Heart, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const FavsDrawer = () => {
  const { favs, favsOpen, setFavsOpen, toggleFav, addToCart } = useStore();

  if (!favsOpen) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={() => setFavsOpen(false)} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-background shadow-2xl flex flex-col animate-fade-in-up">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display text-xl text-foreground">Wishlist ({favs.length})</h3>
          <button onClick={() => setFavsOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {favs.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground gap-3">
            <Heart className="h-12 w-12" />
            <p className="font-body">Your wishlist is empty</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {favs.map((item) => (
              <div key={item.id} className="flex gap-4 bg-card rounded-lg p-3">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-body font-semibold text-foreground text-sm truncate">{item.name}</h4>
                  <p className="text-sm text-accent font-body font-bold mt-1">{item.price}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => { addToCart(item); setFavsOpen(false); }}
                      className="inline-flex items-center gap-1 text-xs font-body text-accent hover:underline"
                    >
                      <ShoppingBag className="h-3 w-3" /> Add to Cart
                    </button>
                    <button onClick={() => toggleFav(item)} className="ml-auto text-xs text-destructive hover:underline font-body">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavsDrawer;
