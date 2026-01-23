import React from 'react';
import { User, ShoppingCart } from "lucide-react";


const Header = ({ countItems }) => {
  return (
    <nav className="flex bg-[rgb(11,96,11)] text-white justify-start items-center">
      <img className="w-[100px] h-auto"
        src="../1.png"
        alt="logo de cinemaz-node-js"
      />

      <ul className='flex text-xl gap-8 list-none m-4'>
        <li><a href="#" className="text-white no-underline hover:text-black transition-colors">Cartelera</a></li>
        <li><a href="#" className="text-white no-underline hover:text-black transition-colors">Promociones</a></li>
        <li><a href="#" className="text-white no-underline hover:text-black transition-colors">Precios Entradas</a></li>
        <li><a href="#" className="text-white no-underline hover:text-black transition-colors">Preguntas Frecuentes</a></li>
        <li className="text-white">Carrito: {countItems}</li>
      </ul>

      <div className="flex gap-8 ml-auto">
        <User className="hover:text-yellow-400 cursor-pointer" />
        <ShoppingCart className="hover:text-yellow-400 cursor-pointer" />
      </div>
    </nav>
  );
};

export default Header;
