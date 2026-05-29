import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

const toNumber = (value) => {
  if (typeof value === "number") return value;
  const numeric = String(value ?? "").replace(/[^\d.]/g, "");
  return Number(numeric) || 0;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  // 💾 Save cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ➕ Add to cart (SAFE + NORMALIZED)
  const addToCart = (product) => {
    const fallbackId = product?.name || product?.title;
    if (!product || (!product.id && !fallbackId)) return;

    const normalizedProduct = {
      id: product.id || fallbackId,
      name: product.name || product.title || "Plant",
      image: product.image,
      price: toNumber(product.price),
      oldPrice: toNumber(product.oldPrice),
      rating: product.rating,
      category: product.category,
      quantity: 1,
    };

    setCart((prev) => {
      const existing = prev.find((item) => item.id === normalizedProduct.id);

      if (existing) {
        return prev.map((item) =>
          item.id === normalizedProduct.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, normalizedProduct];
    });
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0),
    0
  );

  const totalPrice = cart.reduce((sum, item) => {
  const price = toNumber(item.price);
  const qty = Number(item.quantity) || 0;

  return sum + price * qty;
}, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        increaseQty,
        decreaseQty,
        removeItem,
        cartCount,
        totalPrice,
        isCartOpen,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
