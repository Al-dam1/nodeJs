import React from "react";
import Product from "./Product";

const ProductList = ({ products, addToCart }) => {
  return (
    <div
      style={{
        display: "flex",
        marginTop:"20px",
        flexWrap: "wrap",
        gap: "20px",
      }}>
      {products.map((product) => (
        <Product key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
  );
};

export default ProductList;
