import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const CartWidget = () => {
  const { totalQuantity } = useContext(CartContext);

  return (
    <Link to="/cart" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      🛒 <span>{totalQuantity()}</span>
    </Link>
  );
};

export default CartWidget;
