import React, { useState, useContext } from "react";
import ItemCount from "./ItemCount";
import { CartContext } from "../context/CartContext";

const ItemDetail = ({ product }) => {
  const [added, setAdded] = useState(false);
  const { addItem } = useContext(CartContext);

  const handleAdd = (quantity) => {
    console.log("Producto agregado al carrito:", product);
    addItem(product, quantity); 
    setAdded(true);
  };

  if (!product || !product.img) {
  return <p>Cargando detalle del producto...</p>;
}


  return (
    <div style={{ display: "flex", gap: "2rem", padding: "1rem" }}>
      <img  src={`/img/${product.img}`}  alt={product.title}  style={{ width: "250px", borderRadius: "8px" }}/>
      <div>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p>Precio: ${product.price}</p>
        <p>Stock disponible: {product.stock}</p>
        {!added ? (
          <ItemCount stock={product.stock} initial={1} onAdd={handleAdd} />
        ) : (
          <p style={{ color: "green" }}>✅ Producto agregado al carrito</p>
        )}
      </div>
    </div>
  );
};

export default ItemDetail;
