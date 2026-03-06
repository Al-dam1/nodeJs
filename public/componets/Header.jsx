import { Link } from "react-router-dom";
import { User, ShoppingCart } from "lucide-react";
import Preguntas from "../../pages/Preguntas";
import Promociones from "../../pages/Promociones";
import Precios from "../../pages/Precios";


const Header = ({ countItems }) => {
  return (
    <nav className="flex bg-[rgb(11,96,11)] text-white justify-start items-center">
      <img
        className="w-[100px] h-auto"
        src="../1.png"
        alt="logo de cinemaz-node-js"
      />

      <ul className="flex text-xl gap-8 list-none m-4">
        <li>
          <Link
            to="/"
            className="text-white no-underline hover:text-black transition-colors">
            Cartelera
          </Link>
        </li>
        <li>
          <Link
            to="/promociones"
            className="text-white no-underline hover:text-black transition-colors">
            Promociones
          </Link>
        </li>
        <li>
          <Link
            to="/precios"
            className="text-white no-underline hover:text-black transition-colors">
            Precios Entradas
          </Link>
        </li>
        <li>
          <Link
            to="/preguntas"
            className="text-white no-underline hover:text-black transition-colors">
            Preguntas Frecuentes
          </Link>
        </li>
      </ul>

      <div className="flex gap-8 ml-auto">
        <User className="hover:text-yellow-400 cursor-pointer" />
        <ShoppingCart className="hover:text-yellow-400 cursor-pointer" />
      </div>
    </nav>
  );
};

export default Header;
