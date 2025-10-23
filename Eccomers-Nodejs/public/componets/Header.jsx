import React from 'react';
import { User, ShoppingCart, Film } from "lucide-react";

const Header = () => {
  return (
    <nav>
      <img className='logo'
            src="../1.png"
            alt="logo de cinemaz-node-js"
          />
      <ul>
      <li><a href="#">Cartelera</a></li>
      <li><a href="#">Promociones</a></li>
      <li><a href="#">Precios Entradas</a></li>
      <li><a href="#">Preguntas Frecuentes</a></li>
      </ul>
<div className="icons">
      <User className="hover:text-yellow-400 cursor-pointer" />
      <ShoppingCart className="hover:text-yellow-400 cursor-pointer" />
     
</div>
     </nav>
  )
}

export default Header
