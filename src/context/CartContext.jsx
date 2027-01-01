import { useState, useEffect } from "react";
import CartContext from "./CartContext";

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("samthripthi-cart");

    try {
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("samthripthi-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, size, quantity) => {
  setCartItems((previousItems) => {
    const existingItem = previousItems.find(
      (item) =>
        item.id === product.id &&
        item.size === size
    );

    if (existingItem) {
      return previousItems.map((item) =>
        item.id === product.id && item.size === size
          ? {
              ...item,
              quantity: item.quantity + quantity,
            }
          : item
      );
    }

    return [
      ...previousItems,
      {
        id: product.id,
        name: product.name,
        image: product.image,
        size: size,
        quantity: quantity,
      },
    ];
  });
};

  const removeFromCart = (id, size) => {
    setCartItems((items) =>
      items.filter((item) => !(item.id === id && item.size === size))
    );
  };

  const updateQuantity = (id, size, quantity) => {
    if (quantity < 1) return;

    setCartItems((items) =>
      items.map((item) =>
        item.id === id && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}