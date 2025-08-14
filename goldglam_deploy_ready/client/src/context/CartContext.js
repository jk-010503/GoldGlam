import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('goldglam_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save cart to localStorage on change
  useEffect(() => {
    localStorage.setItem('goldglam_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Add item to cart (with quantity)
  const addToCart = (item) => {
    const exists = cartItems.find(p => p.id === item.id);
    if (exists) {
      setCartItems(cartItems.map(p =>
        p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
      ));
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
  };

  // Remove item completely
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(p => p.id !== id));
  };

  // Update quantity
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) {
      removeFromCart(id);
    } else {
      setCartItems(cartItems.map(p =>
        p.id === id ? { ...p, quantity } : p
      ));
    }
  };

  // Clear cart
  const clearCart = () => setCartItems([]);

  // Calculate total price
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
