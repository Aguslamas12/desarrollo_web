import logo from './logo.svg';
import './App.css';
import Titulo from './components/Titulo';
import TarjetaDePerfil from './components/TarjetaDePerfil';
import { useState } from 'react';
import ListaDeHabilidades from './components/ListaDeHabilidades';
function App() {
  const usuario1= {
    nombre: "Agustin",
    edad: "25",
    profesion: "Programador",
  }
  const [MostrarLista, setMostrarLista]= useState(false)
  const CambiarEstado =()=>{
    setMostrarLista(!MostrarLista)
  }

  const habilidades= ["HTML", "React", "Python"]
  return (
    <div className="App">
      {/* PARTE 1: COMPONENTES Y PROPS*/}

      <Titulo/>
      <TarjetaDePerfil nombre= {usuario1.nombre} edad= {usuario1.edad} profesion= {usuario1.profesion}/>

      {/* PARTE 2: INTERACTIVIDAD Y RENDERIZADO DINAMICO*/}

      <button onClick={CambiarEstado}>{MostrarLista? "Mostrar Lista": "Ocultar Lista"}</button>
      <ListaDeHabilidades habilidades={habilidades}/>
      {MostrarLista && <ListaDeHabilidades habilidades={habilidades} />}
    </div>
  );
}

export default App;
