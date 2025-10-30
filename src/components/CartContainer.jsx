import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config"; 

const CartContainer = () => {
  const { cart, removeItem, clearCart, totalPrice } = useContext(CartContext);

   const handleCheckout = async () => {
    const order = {
      buyer: {
        name: "Ezequiel",
        email: "ezequiel@example.com",
        phone: "1234567890",
      },
      items: cart,
      total: totalPrice(),
      date: serverTimestamp(),
    };

    try {
      const docRef = await addDoc(collection(db, "orders"), order);
      alert(`Compra realizada con éxito. ID de la orden: ${docRef.id}`);
      clearCart();
    } catch (error) {
      console.error("Error al generar la orden: ", error);
    }
  };

  // 🛒 Si el carrito está vacío
  if (cart.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: "2rem" }}>
        <h2>Tu carrito está vacío 🛍️</h2>
        <Link to="/" className="btn btn-dark" style={{ marginTop: "1rem" }}>
          Volver al inicio
        </Link>
      </div>
    );
  }

  // 🛍️ Si hay productos en el carrito
  return (
    <div style={{ padding: "1rem" }}>
      <h2>Carrito</h2>
      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            borderBottom: "1px solid #ccc",
            padding: "1rem 0",
          }}
        >
          <img src={item.img.replace("..", "")} alt={item.name} width="80" />
          <div>
            <h4>{item.name}</h4>
            <p>Precio: ${item.price}</p>
            <p>Cantidad: {item.quantity}</p>
            <p>Subtotal: ${item.price * item.quantity}</p>
            <button
              onClick={() => removeItem(item.id)}
              className="btn btn-sm btn-outline-danger"
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}

      <h3 style={{ marginTop: "2rem" }}>Total: ${totalPrice()}</h3>

      <div style={{ marginTop: "1rem" }}>
        <button onClick={clearCart} className="btn btn-danger">
          Vaciar carrito
        </button>
        <Link to="/checkout">
  <button className="btn btn-success" style={{ marginLeft: "1rem" }}>
    Finalizar compra
  </button>
</Link>

      </div>
    </div>
  );
};

export default CartContainer;