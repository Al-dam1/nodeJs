import React from "react";
import Header from "../Eccomers-Nodejs/public/componets/Header";
import Footer from "../Eccomers-Nodejs/public/componets/Footer";
import { Bold } from "lucide-react";

const Precios = () => {
  return (
    <>
      <Header />
      <section className="max-w-4xl mx-auto px-4 py-12 bg-neutral-900 text-white space-y-10">

  {/* SALAS 2D */}
  <div className="bg-neutral-800 p-6 rounded-xl shadow-md">
    <h2 className="text-2xl font-bold mb-4 border-b border-neutral-700 pb-2">
      SALAS 2D
    </h2>

    <ul className="space-y-2 text-neutral-300">
      <li>General: <span className="text-white font-semibold">$12.000</span></li>
      <li>Menores y Mayores: <span className="text-white font-semibold">$9.500</span></li>
      <li>Lunes a Miércoles – Mitad de Precio: <span className="text-white font-semibold">$6.000</span></li>
      <li>Personas con CUD: <span className="text-white font-semibold">$9.500</span></li>
      <li>Promoción Jueves a Domingo y Feriados: <span className="text-white font-semibold">$9.500</span></li>
    </ul>
  </div>

  {/* SALAS 3D */}
  <div className="bg-neutral-800 p-6 rounded-xl shadow-md">
    <h2 className="text-2xl font-bold mb-4 border-b border-neutral-700 pb-2">
      SALAS 3D
    </h2>

    <ul className="space-y-2 text-neutral-300">
      <li>General: <span className="text-white font-semibold">$14.000</span></li>
      <li>Menores y Mayores: <span className="text-white font-semibold">$11.500</span></li>
      <li>Lunes a Miércoles – Mitad de Precio: <span className="text-white font-semibold">$7.000</span></li>
      <li>Personas con CUD: <span className="text-white font-semibold">$11.500</span></li>
      <li>Promoción Jueves a Domingo y Feriados: <span className="text-white font-semibold">$11.500</span></li>
    </ul>
  </div>

  {/* VENTA ONLINE */}
  <div className="bg-neutral-800 p-6 rounded-xl shadow-md">
    <h2 className="text-2xl font-bold mb-4 border-b border-neutral-700 pb-2">
      VENTA ONLINE
    </h2>

    <div className="space-y-3 text-neutral-300 leading-relaxed">
      <p>
        Se cobrará <span className="text-white font-semibold">$650</span> de cargo
        por servicio web adicional al valor de cada entrada adquirida.
      </p>

      <p>
        La entrada <span className="font-semibold text-white">Menores</span> aplica
        a niños menores de 11 años. El precio <span className="font-semibold text-white">Mayores</span> aplica a partir de los 60 años.
      </p>

      <p>
        Las promociones <span className="font-semibold text-white">2x1</span> se
        aplican sobre el valor de la entrada general de cada complejo.
      </p>

      <p>
        La promoción <span className="font-semibold text-white">Lunes a Miércoles
        Mitad de Precio</span> no es válida los días feriados. Menores de 2 años
        ingresan sin abonar entrada (deben permanecer en la butaca del adulto a
        cargo).
      </p>

      <p>
        Las personas con <span className="font-semibold text-white">Certificado Único
        de Discapacidad</span> deben comprar sus entradas en boletería presentando
        los documentos correspondientes. Podrán adquirir hasta 2 entradas a
        precio especial.
      </p>
    </div>
  </div>

</section>

      <Footer />
    </>
  );
};

export default Precios;
