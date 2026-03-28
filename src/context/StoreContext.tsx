import { createContext, useContext, useState, ReactNode } from "react";

type CartItem = { id: number; name: string; price: string; image: string; qty: number };
type FavItem = { id: number; name: string; price: string; image: string };

type StoreContextType = {
  cart: CartItem[];
  favs: FavItem[];
  addToCart: (item: Omit<CartItem, "qty">) => void;
  removeFromCart: (id: number) => void;
  updateQty: (id: number, qty: number) => void;
  toggleFav: (item: FavItem) => void;
  isFav: (id: number) => boolean;
  cartCount: number;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  favsOpen: boolean;
  setFavsOpen: (v: boolean) => void;
};

const StoreContext = createContext<StoreContextType | null>(null);

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
};

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favs, setFavs] = useState<FavItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [favsOpen, setFavsOpen] = useState(false);

  const addToCart = (item: Omit<CartItem, "qty">) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...item, qty: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id: number) => setCart((prev) => prev.filter((i) => i.id !== id));

  const updateQty = (id: number, qty: number) => {
    if (qty < 1) return removeFromCart(id);
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };

  const toggleFav = (item: FavItem) => {
    setFavs((prev) => (prev.find((i) => i.id === item.id) ? prev.filter((i) => i.id !== item.id) : [...prev, item]));
  };

  const isFav = (id: number) => favs.some((i) => i.id === id);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <StoreContext.Provider value={{ cart, favs, addToCart, removeFromCart, updateQty, toggleFav, isFav, cartCount, cartOpen, setCartOpen, favsOpen, setFavsOpen }}>
      {children}
    </StoreContext.Provider>
  );
};
