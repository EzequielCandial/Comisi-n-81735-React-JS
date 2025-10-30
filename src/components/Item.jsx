import React from "react";
import { Link } from "react-router-dom";

const Item = ({ product }) => {
  return (
    <div className="product-card">
      <img
        src={`/img/${product.img}`}
        alt={product.name}
        className="product-img"
      />
      <h3>{product.name}</h3>
      <p>Precio: ${product.price}</p>
      <Link to={`/item/${product.id}`}>
        <button className="btn-detalle">Ver detalle</button>
      </Link>
    </div>
  );
};

export default Item;








//import React from "react";
//import { Link } from "react-router-dom";

//const Item = ({ product }) => {
//  return (
//    <div className="product-card">
//  <img src={product.img} alt={product.name} className="product-img" />
//  <h3>{product.title}</h3>
//  <p>Precio: ${product.price}</p>
//  <Link to={`/item/${product.id}`}>
 //   <button>Ver detalle</button>
 // </Link>
//</div>

//  );
//};

//export default Item;
//