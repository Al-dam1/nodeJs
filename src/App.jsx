import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Home from "../layaut/Home";
import Header from "../public/componets/Header";
import Product from "../public/componets/Product";
import Preguntas from "../pages/Preguntas";
import Promociones from "../pages/Promociones";
import Precios from "../pages/Precios";

function App() {
  // const [count, setCount] = useState(0);
  // const productos = ["zapatillas", "remeras", "bolsos", "botines"];
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    const productExist = cart.find((item) => item.id === product.id);

    if (productExist) {
      // si existe sumar cantidad
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item,
        ),
      );
    } else {
      // si no existe agregarlo con cantidad 1
      setCart([...cart, { ...product, cantidad: 1 }]);
    }
  };

  // borrar product
  const borrarProduct = (product) => {
    setCart(
      cart
        .map((item) => {
          if (item.id === product.id) {
            if (item.cantidad > 1) {
              return { ...item, cantidad: item.cantidad - 1 };
            } else {
              return null; // eliminar del carrito
            }
          }
          return item;
        })
        .filter((item) => item !== null),
    );
  };

  return (
    <Router>
      {/* Header recibe cantidad de items en carrito */}

      <Routes>
        <Route
          path="/"
          element={
            <Home
              cartItems={cart}
              handleAddToCart={handleAddToCart}
              borrarProduct={borrarProduct}
            />
          }
        />
            <Route path="/promociones" element={<Promociones />} />
                <Route path="/preguntas" element={<Preguntas />} />
        <Route path="/precios" element={<Precios />} />
      </Routes>
    </Router>
  );
}

export default App;
