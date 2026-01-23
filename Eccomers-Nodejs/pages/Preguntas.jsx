import React from "react";
import Header from "../Eccomers-Nodejs/public/componets/Header";
import Footer from "../Eccomers-Nodejs/public/componets/Footer";

const Preguntas = () => {
  return (
    <div>
      <Header />
      <section className="max-w-4xl mx-auto px-4 py-12">
  
  <h2 className="text-3xl font-bold text-white mb-8 border-b border-neutral-700 pb-3">
    PREGUNTAS FRECUENTES
  </h2>

  <h3 className="text-lg md:text-xl font-semibold text-white mt-6">
    ¿Cuál es el precio de las entradas?
  </h3>
  <p className="text-neutral-300 mt-2 leading-relaxed">
    El precio de las entradas lo podés consultar en la sección PRECIOS
    ENTRADAS o aquí.
  </p>

  <h3 className="text-lg md:text-xl font-semibold text-white mt-6">
    ¿Qué beneficios y promociones tienen?
  </h3>
  <p className="text-neutral-300 mt-2 leading-relaxed">
    Los beneficios y promociones los podes consultar en la sección
    PROMOCIONES o aquí. Recordá que las promociones y beneficios no son
    acumulables.
  </p>

  <h3 className="text-lg md:text-xl font-semibold text-white mt-6">
    ¿Los menores de 2 años pagan entrada?
  </h3>
  <p className="text-neutral-300 mt-2 leading-relaxed">
    Menores de 2 años ingresan sin abonar entrada, pero deben permanecer en la
    butaca del adulto a cargo.
  </p>

  <h3 className="text-lg md:text-xl font-semibold text-white mt-6">
    Tengo Certificado Único de Discapacidad (CUD) ¿cómo compro mis entradas?
  </h3>
  <p className="text-neutral-300 mt-2 leading-relaxed">
    Las personas con CUD deben comprar sus entradas en la boletería presentando
    los documentos correspondientes. Podrán comprar 2 entradas a precio
    especial.
  </p>

  <h3 className="text-lg md:text-xl font-semibold text-white mt-6">
    Menores en películas para mayores, ¿se puede?
  </h3>
  <p className="text-neutral-300 mt-2 leading-relaxed">
    En el caso de películas SAM13 y SAM16, sólo está permitido el ingreso de
    menores acompañados por un adulto autorizado. Descargá el formulario{" "}
    <a href="#" className="text-green-500 hover:text-green-400 underline">
      AQUÍ
    </a>.
  </p>

</section>

      <Footer />
    </div>
  );
};

export default Preguntas;
