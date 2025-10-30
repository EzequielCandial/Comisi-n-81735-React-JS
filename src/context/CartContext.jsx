import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // agregar producto
  const addItem = (product, quantity) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      // si ya existe, sumo cantidades
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity }]);
    }
  };

  // eliminar producto
  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // vaciar carrito
  const clearCart = () => setCart([]);

  // total unidades
  const totalQuantity = ()=> {
    return cart.reduce((acc, item) => acc += item.quantity, 0)
  }
  

  // total precio
  const totalPrice = ()=> {
    return cart.reduce((acc, item) => (acc += item.quantity * item.price), 0)
  }

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, clearCart, totalQuantity, totalPrice}}>
      {children}
    </CartContext.Provider>
  );
};
