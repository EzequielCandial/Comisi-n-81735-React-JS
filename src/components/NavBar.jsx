import React from "react";
import { NavLink } from "react-router-dom";
import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav style={{ display: "flex", gap: "1rem", alignItems: "center", padding: "1rem", borderBottom: "1px solid #ddd" }}>
      <NavLink to="/" style={{ fontWeight: "bold", textDecoration: "none" }}>Papelería MDP</NavLink>
      <NavLink to="/category/cuadernos">Cuadernos</NavLink>
      <NavLink to="/category/lapiceras">Lapiceras</NavLink>
      <NavLink to="/category/agendas">Agendas</NavLink>
      <div style={{ marginLeft: "auto" }}>
        <CartWidget />
      </div>
    </nav>
  );
};

export default NavBar;
