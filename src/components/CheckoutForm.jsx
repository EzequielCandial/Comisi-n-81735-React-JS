import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { db } from "../firebase/config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const CheckoutForm = () => {
  const { cart, totalPrice, clearCart } = useContext(CartContext);
  const [form, setForm] = useState({ nombre: "", email: "", telefono: "" });
  const [orderId, setOrderId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nombre || !form.email || !form.telefono) {
      alert("Por favor completa todos los campos");
      return;
    }

    const order = {
      buyer: form,
      items: cart,
      total: totalPrice,
      date: serverTimestamp()
    };

    try {
      const docRef = await addDoc(collection(db, "orders"), order);
      setOrderId(docRef.id);
      clearCart();
    } catch (error) {
      console.error("Error al generar la orden: ", error);
    }
  };

  if (orderId) {
    return (
      <div>
        <h2>✅ Gracias por tu compra</h2>
        <p>Tu número de orden es: <strong>{orderId}</strong></p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "400px" }}>
      <h2>Finalizar Compra</h2>
      <input type="text" name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} />
      <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input type="text" name="telefono" placeholder="Teléfono" value={form.telefono} onChange={handleChange} />
      <button type="submit">Generar Orden</button>
    </form>
  );
};

export default CheckoutForm;
