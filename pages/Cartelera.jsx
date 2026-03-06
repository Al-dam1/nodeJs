import React from "react";

let productos = [
  {
    id: 1,
    titulo: "Celular Motorola G24 Power",
    imagen: "https://via.placeholder.com/200x150?text=Motorola+G24+Power",
    descripcion: "Celular de gama media con batería de 6000 mAh y 8GB de RAM.",
  },
  {
    id: 2,
    titulo: "Samsung Galaxy A15",
    imagen: "https://via.placeholder.com/200x150?text=Samsung+Galaxy+A15",
    descripcion: "Pantalla Super AMOLED y gran rendimiento para el día a día.",
  },
  {
    id: 3,
    titulo: "iPhone 13",
    imagen: "https://via.placeholder.com/200x150?text=iPhone+13",
    descripcion:
      "Cámara dual avanzada y chip A15 Bionic con excelente rendimiento.",
  },
   {
    id: 4,
    titulo: "iPhone 13",
    imagen: "https://via.placeholder.com/200x150?text=iPhone+13",
    descripcion:
      "Cámara dual avanzada y chip A15 Bionic con excelente rendimiento.",
  },
   {
    id: 5,
    titulo: "iPhone 13",
    imagen: "https://via.placeholder.com/200x150?text=iPhone+13",
    descripcion:
      "Cámara dual avanzada y chip A15 Bionic con excelente rendimiento.",
  },
   {
    id: 6,
    titulo: "iPhone 13",
    imagen: "https://via.placeholder.com/200x150?text=iPhone+13",
    descripcion:
      "Cámara dual avanzada y chip A15 Bionic con excelente rendimiento.",
  },
   {
    id: 7,
    titulo: "iPhone 13",
    imagen: "https://via.placeholder.com/200x150?text=iPhone+13",
    descripcion:
      "Cámara dual avanzada y chip A15 Bionic con excelente rendimiento.",
  },
   {
    id: 8,
    titulo: "iPhone 13",
    imagen: "https://via.placeholder.com/200x150?text=iPhone+13",
    descripcion:
      "Cámara dual avanzada y chip A15 Bionic con excelente rendimiento.",
  },
];

const Cartelera = () => {
  return (
   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
  {productos.map((p) => (
    <div
      key={p.id}
      className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
    >
      <img
        src={p.imagen}
        alt={p.titulo}
        className="w-full h-48 object-cover"
      />

      <div className="p-4 space-y-2">
        <h2 className="text-xl font-bold text-gray-800">
          {p.titulo}
        </h2>

        <p className="text-gray-600 text-sm">
          {p.descripcion}
        </p>
      </div>
    </div>
  ))}
</div>

  );
};

export default Cartelera;
