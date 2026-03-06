import React from 'react'

function Tarjeta({titulo,img,descripcion,botonTexto,botonColor}){
  return (
    <div>
      <h2>{titulo}</h2>
      <p>{descripcion}</p>
      <img src={img}/>
      <button texto={botonTexto} color={botonColor}></button>
    </div>
  )
}

export default Tarjeta
