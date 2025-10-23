import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "../public/componets/Header";
import Footer from "../public/componets/Footer";
import Presentacion from "../public/componets/Presentacion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import MovieSlider from "../public/componets/Slider";

function App() {
  const [count, setCount] = useState(0);
  const productos = ["zapatillas", "remeras", "bolsos", "botines"];

  return (
    <>
      <Header />
      <MovieSlider/>
      <p>hacer una pagina de ventas de cine .catalgo .filtros por genero .seleccion de butacas .carrito y pago online .confirmacion por correo o QR</p>
      <Presentacion/>
      <Footer />
    </>
  );
}

export default App;
