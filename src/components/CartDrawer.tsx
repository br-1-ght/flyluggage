import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const CartDrawer = () => {
  const { cart, cartOpen, setCartOpen, removeFromCart, updateQty } = useStore();

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-background shadow-2xl flex flex-col animate-fade-in-up">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display text-xl text-foreground">Your Cart ({cart.length})</h3>
          <button onClick={() => setCartOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground gap-3">
            <ShoppingBag className="h-12 w-12" />
            <p className="font-body">Your cart is empty</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-4 bg-card rounded-lg p-3">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-body font-semibold text-foreground text-sm truncate">{item.name}</h4>
                  <p className="text-sm text-accent font-body font-bold mt-1">{item.price}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-7 h-7 rounded border border-border flex items-center justify-center hover:bg-muted transition-colors">
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-sm font-body font-medium w-6 text-center">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-7 h-7 rounded border border-border flex items-center justify-center hover:bg-muted transition-colors">
                      <Plus className="h-3 w-3" />
                    </button>
                    <button onClick={() => removeFromCart(item.id)} className="ml-auto text-xs text-destructive hover:underline font-body">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {cart.length > 0 && (
          <div className="p-5 border-t border-border">
            <button className="w-full bg-accent text-accent-foreground py-3 font-body font-semibold text-sm uppercase tracking-wider hover:bg-gold-light transition-colors rounded-sm">
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
