import React from "react";
import Header from "../Eccomers-Nodejs/public/componets/Header";
import Footer from "../Eccomers-Nodejs/public/componets/Footer";

const Promociones = () => {
  return (
    <div>
      <Header />
     <section className="max-w-5xl mx-auto px-4 py-12 space-y-10 bg-neutral-900">

  {/* CLARÍN 365 */}
  <div className="flex flex-col md:flex-row gap-6 bg-neutral-800 p-6 rounded-xl shadow-md">
    <img
      src="https://atlasservidor.s3.sa-east-1.amazonaws.com/artes_peliculas/Destacados/365.png"
      alt="logo de 365"
      className="w-32 h-auto object-contain"
    />

    <div>
      <h3 className="text-lg md:text-xl font-semibold text-white">
        2x1 en Entradas de Cine, todos los días con Clarín 365. Exclusivo venta online.
      </h3>

      <p className="text-neutral-300 mt-2 leading-relaxed">
        El beneficio sólo es aplicable a compras dentro de la web. Sólo se
        aceptará una tarjeta por transacción, por día y por película. Sujeto a
        capacidad de salas y restricciones. No combinable con otras promociones.
      </p>
    </div>
  </div>

  {/* CLUB LA NACIÓN */}
  <div className="flex flex-col md:flex-row gap-6 bg-neutral-800 p-6 rounded-xl shadow-md">
    <img
      src="https://www.cinemaadrogue.com/images/promos/club-la-nacion.png"
      alt="logo de club la nación"
      className="w-32 h-auto object-contain"
    />

    <div>
      <h3 className="text-lg md:text-xl font-semibold text-white">
        2x1 en Entradas de Cine con Club La Nación. Exclusivo venta online.
      </h3>

      <p className="text-neutral-300 mt-2 leading-relaxed">
        Beneficio válido sólo para compras web. Aplica sobre la entrada de mayor
        valor del complejo. Ambas entradas deben utilizarse el mismo día y
        función. No acumulable.
      </p>
    </div>
  </div>

  {/* BANCO CIUDAD */}
  <div className="flex flex-col md:flex-row gap-6 bg-neutral-800 p-6 rounded-xl shadow-md">
    <img
      src="https://atlasservidor.s3.sa-east-1.amazonaws.com/artes_peliculas/Destacados/2560px-Logo_Banco_Ciudad.svg+(1).png"
      alt="logo banco ciudad"
      className="w-32 h-auto object-contain"
    />

    <div>
      <h3 className="text-lg md:text-xl font-semibold text-white">
        2x1 en Entradas de Cine con Tarjeta Débito Banco Ciudad
      </h3>

      <p className="text-neutral-300 mt-2 leading-relaxed">
        Promoción válida para funciones 2D y 3D. Abonando una entrada a tarifa
        mayor se entrega otra para la misma función. No válido en boletería ni
        ATM.
      </p>
    </div>
  </div>

  {/* CRÓNICA */}
  <div className="flex flex-col md:flex-row gap-6 bg-neutral-800 p-6 rounded-xl shadow-md">
    <img
      src="https://atlasservidor.s3.sa-east-1.amazonaws.com/artes_peliculas/Destacados/CRONICA-300+(1).png"
      alt="logo crónica"
      className="w-32 h-auto object-contain"
    />

    <div>
      <h3 className="text-lg md:text-xl font-semibold text-white">
        2x1 en Entradas de Cine con la App Club Crónica
      </h3>

      <p className="text-neutral-300 mt-2 leading-relaxed">
        Para acceder al beneficio deberás solicitar un código desde la App Club
        Crónica. Sujeto a disponibilidad y restricciones de películas.
      </p>
    </div>
  </div>

  {/* CLUB MOVISTAR */}
  <h2 className="text-2xl font-bold text-white border-b border-neutral-700 pb-2 mt-12">
    Club Movistar
  </h2>

  <div className="flex flex-col md:flex-row gap-6 bg-neutral-800 p-6 rounded-xl shadow-md">
    <div>
      <h3 className="text-lg md:text-xl font-semibold text-white">
        2x1 en Entradas de Cine con Club Movistar
      </h3>

      <p className="text-neutral-300 mt-2 leading-relaxed">
        El código debe solicitarse en clubmovistar.com.ar. Puede usarse en web,
        ATM o boletería. No acumulable con otras promociones.
      </p>
    </div>
  </div>

  {/* UALÁ */}
  <div className="flex flex-col md:flex-row gap-6 bg-neutral-800 p-6 rounded-xl shadow-md">
    <img
      src="https://atlasservidor.s3.sa-east-1.amazonaws.com/artes_peliculas/Destacados/Uala_Logo_Lockup_Vertical_FondoBlanco+(1)+copia.jpg"
      alt="logo uala"
      className="w-32 h-auto object-contain"
    />

    <div>
      <h3 className="text-lg md:text-xl font-semibold text-white">
        2x1 en Entradas de Cine con Tarjeta Mastercard Ualá
      </h3>

      <p className="text-neutral-300 mt-2 leading-relaxed">
        Válido para funciones tradicionales 2D y 3D. Exclusivo venta online.
        Sujeto a disponibilidad y restricciones.
      </p>
    </div>
  </div>

  {/* PERSONAL PAY */}
  <div className="flex flex-col md:flex-row gap-6 bg-neutral-800 p-6 rounded-xl shadow-md">
    <img
      src="https://atlasservidor.s3.sa-east-1.amazonaws.com/artes_peliculas/Destacados/PersonalPay_Vertical_ConIcono_Pos+(1).png"
      alt="logo personal pay"
      className="w-32 h-auto object-contain"
    />

    <div>
      <h3 className="text-lg md:text-xl font-semibold text-white">
        2x1 en Entradas de Cine con Personal Pay
      </h3>

      <p className="text-neutral-300 mt-2 leading-relaxed">
        Beneficio exclusivo para compras online. No acumulable con otras
        promociones. Sujeto a capacidad de salas.
      </p>
    </div>
  </div>

  {/* CUPONSTAR */}
  <h2 className="text-2xl font-bold text-white border-b border-neutral-700 pb-2 mt-12">
    Cuponstar HR
  </h2>

  <div className="flex flex-col md:flex-row gap-6 bg-neutral-800 p-6 rounded-xl shadow-md">
    <div>
      <h3 className="text-lg md:text-xl font-semibold text-white">
        2x1 en Entradas de Cine con Cuponstar HR
      </h3>

      <p className="text-neutral-300 mt-2 leading-relaxed">
        Código provisto por plataforma Cuponstar HR. Válido en web, ATM o
        boletería. No acumulable con otras promociones.
      </p>
    </div>
  </div>

</section>


      <Footer />
    </div>
  );
};

export default Promociones;
