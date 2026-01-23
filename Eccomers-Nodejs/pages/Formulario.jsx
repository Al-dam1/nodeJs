import React, { useState } from 'react';
export default function Formulario() {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  function manejarEnvio(evento) {
      evento.preventDefault();
      alert(`Formulario enviado por: ${apellido} ${nombre}`);
     
  }
  return (
     <form
  onSubmit={manejarEnvio}
  className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow space-y-4"
>
  <input
    type="text"
    value={nombre}
    onChange={(e) => setNombre(e.target.value)}
    placeholder="Ingresa tu nombre/s"
    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <input
    type="text"
    value={apellido}
    onChange={(e) => setApellido(e.target.value)}
    placeholder="Ingresa tu apellido/s"
    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <button
    type="submit"
    className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
  >
    Enviar
  </button>
</form>

  );
}
