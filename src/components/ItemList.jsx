import React from "react";
import Item from "./Item";

const ItemList = ({ products }) => {
  return (
    <div className="container mt-4">
      <div className="row">
        {products.map(product => (
          <div key={product.id} className="col-12 col-sm-6 col-md-4 mb-4">
            <Item product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItemList;

