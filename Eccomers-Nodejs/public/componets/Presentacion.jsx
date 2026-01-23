import  { useState }  from "react";
import { presentacion } from "../../utils/data";
const Presentacion = () => {
const destinos = [
    { label: 'DEPREDADOR: TIERRAS SALVAJES', url: 'https://www.alicante.es' },
    { label: 'ZOOTOPIA 2', url: 'https://www.usa.gov' },
    { label: 'JUJUTSU KAISEN: EJECUCION', url: 'https://www.miami.gov' },
    { label: 'NO ALIMENTES A LOS NIÑOS', url: 'https://www.alicante.es' },
    { label: 'NADA ES LO QUE PARECE 3', url: 'https://www.usa.gov' },
    { label: 'TELEFONO NEGRO 2', url: 'https://www.miami.gov' },
  ];

  // Tu función para abrir la pestaña
  const manejarCambio = (e) => {
    const url = e.target.value;
    if (url) window.open(url, '_blank');
  };

  


  return (
    <>
    <form>
      <p>Peliculas:</p>
      
      <select onChange={manejarCambio} defaultValue="">
        <option value="" disabled>  Peliculas </option>
        
        {/* Aquí mezclamos JS con HTML usando .map() */}
        {destinos.map((lugar, i) => (
          <option key={i} value={lugar.url}>
            {lugar.label}
          </option>
        ))}
      
      </select>
    </form>
 
<section style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', marginTop: '30px', flexDirection:'center' }}>
          {presentacion.map((peli) => (
            <div key={peli.id} style={{ width: '250px', border: '2px solid #ccc', padding: '20px' }}>
              
              {/* Usamos la propiedad imagenUrl del objeto */}
              <img 
                src={peli.imagenUrl} 
                alt={peli.titulo} 
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
              
              <h3>{peli.titulo}</h3>
              <p>{peli.descripcion}</p>
            </div>
          ))}
        </section>

      

      {/* * Secciones
      <MovieSection title="🎬 Nuevos Estrenos" movies={nuevos} />
      <MovieSection title="🍿 En Cartelera" movies={cartelera} />
      <MovieSection title="🚀 Próximos Lanzamientos" movies={lanzamientos} />  */}
    </>
  );
};

export default Presentacion;
