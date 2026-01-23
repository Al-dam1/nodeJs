import React from 'react';

const Product = ({ product, addToCart }) => {
 if (!product) {
 console.error("Product llegó undefined");
 return <p>Error: producto no encontrado</p>;
 }

 const { titulo, price, imagenUrl, descripcion } = product; 

 return (

 <div style={{ border: '2px solid #000000ff', padding: '20px', width: '200px' }}>
      
     
      {imagenUrl && imagenUrl !== '/' ? (
          <img 
              src={imagenUrl} 
              alt={titulo} 
              style={{ width: '100%', height: 'auto', maxHeight: '150px', objectFit: 'cover'}}
          />
      ) : (
          <div style={{ width: '100%', height: '150px', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666', fontSize: '14px' }}>
            
          </div>
      )}


<h3>{titulo}</h3> 
      <p>{descripcion}</p>
<p style={{ fontWeight: 'bold' }}>${price}</p>

<button onClick={() => addToCart(product)}>
 Agregar al carrito
 </button>
 </div>
 );
};

export default Product;