import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeItem, clearCart, totalPrice } = useContext(CartContext);

  if (cart.length === 0) {
    return <h2> El carrito está vacío</h2>;
  }

  return (
    <div className="cart-container">
  <h2>Tu Carrito</h2>
  {cart.map(item => (
    <div key={item.id} className="cart-item">
      <span>{item.title} (x{item.quantity})</span>
      <span>${item.price * item.quantity}</span>
      <button onClick={() => removeItem(item.id)} className="danger">❌</button>
    </div>
  ))}
  <h3>Total: ${totalPrice}</h3>
  <div className="cart-buttons">
    <button onClick={clearCart} className="danger">Vaciar carrito</button>
    <Link to="/checkout">
      <button className="success">Finalizar compra</button>
    </Link>
  </div>
</div>

  );
};

export default Cart;
