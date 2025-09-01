import React from 'react'

export default function ListaDeHabilidades({habilidades}) {
  return (
    <div>
        <h2>Mis habilidades</h2>
        {habilidades.length > 0 ? (
          <ul>
            {habilidades.map((habilidad, index)=> (
              <li key={index}>{habilidad}</li>
            ))}
          </ul>
        ): (<p>No hay habilidades</p>)
        }
    </div>
  )
}
