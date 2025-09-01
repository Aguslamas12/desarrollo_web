import React from 'react'

export default function TarjetaDePerfil({nombre, edad, profesion}) {
  return (
    <div>
        <p>Nombre: {nombre}</p>
        <p>Edad: {edad}</p>
        <p>Profesion: {profesion}</p>
    </div>
  )
}
