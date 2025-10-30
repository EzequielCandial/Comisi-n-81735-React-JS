import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { db } from "../firebase/config";
import { collection, addDoc, Timestamp } from "firebase/firestore";

const Checkout = () => {
  const { cart, clearCart, totalPrice } = useContext(CartContext);

  const [buyer, setBuyer] = useState({
    nombre: "",
    apellido: "",
    direccion: "",
    email: "",
    emailConfirm: "",
  });

  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setBuyer({ ...buyer, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validaciones
    if (buyer.email !== buyer.emailConfirm) {
      setError("Los correos no coinciden.");
      return;
    }

    if (!buyer.nombre || !buyer.apellido || !buyer.direccion) {
      setError("Por favor complete todos los campos.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const order = {
        buyer,
        items: cart.map((prod) => ({
          id: prod.id,
          name: prod.name,
          price: prod.price,
          quantity: prod.quantity,
        })),
        total: totalPrice(),
        date: Timestamp.now(),
      };

      const ordersRef = collection(db, "orders");
      const docRef = await addDoc(ordersRef, order);

      setOrderId(docRef.id);
      clearCart();
    } catch (err) {
      console.error(err);
      setError("Ocurrió un error al procesar la compra.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Mensaje de compra realizada
  if (orderId) {
    return (
      <div className="container text-center mt-5">
        <h2>✅ ¡Gracias por tu compra, {buyer.nombre}!</h2>
        <p>Tu pedido ha sido registrado correctamente.</p>
        <p>
          <strong>ID de la orden:</strong> <span style={{ color: "green" }}>{orderId}</span>
        </p>
        <p>En breve recibirás un correo con los detalles de tu compra.</p>

        <a href="/" className="btn btn-dark mt-4">
          Volver al inicio
        </a>
      </div>
    );
  }

  // 🧾 Formulario de datos del comprador
  return (
    <div className="container mt-4">
      <h2>Complete el formulario con sus datos</h2>

      <form onSubmit={handleSubmit} className="mt-3" style={{ maxWidth: "500px" }}>
        <input
          type="text"
          name="nombre"
          placeholder="Ingrese su nombre"
          value={buyer.nombre}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />

        <input
          type="text"
          name="apellido"
          placeholder="Ingrese su apellido"
          value={buyer.apellido}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />

        <input
          type="text"
          name="direccion"
          placeholder="Ingrese su dirección de envío"
          value={buyer.direccion}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Ingrese su correo"
          value={buyer.email}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />

        <input
          type="email"
          name="emailConfirm"
          placeholder="Repita su correo"
          value={buyer.emailConfirm}
          onChange={handleChange}
          className="form-control mb-3"
          required
        />

        {error && <p className="text-danger">{error}</p>}

        <button type="submit" className="btn btn-success">
          {loading ? "Procesando compra..." : "Completar compra"}
        </button>
      </form>
    </div>
  );
};

export default Checkout;
