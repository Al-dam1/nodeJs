import React from 'react'
import Header from '../public/componets/Header'
import Presentacion from '../public/componets/Presentacion'
import MovieSlider from '../public/componets/Slider'
import Tarjeta from '../public/componets/Tarjeta'
import Footer from '../public/componets/Footer'
import Product from '../public/componets/Product'
import { producto } from '../utils/data'
import ProductList from '../public/componets/ProductList'
import Cart from '../public/componets/Cart'
import Formulario from '../pages/Formulario'

const Home = ({ cartItems = [], handleAddToCart }) => {
  const countItems = cartItems.length;

  return (
    <div>
      <Header countItems={countItems} />
      <MovieSlider />
      <Presentacion />
      <Product/>
      <Formulario/>
      <ProductList 
        products={producto} 
        addToCart={handleAddToCart}
      />

      <Cart cartItems={cartItems} />

      {producto.map((promocion) => (
        <Tarjeta
          key={promocion.id}
          titulo={promocion.titulo}
          descripcion={promocion.descripcion}
          img={promocion.imagenUrl}
          botonTexto="ver mas"
        />
      ))}

    
      <Footer />
    </div>
  );
};


export default Home
