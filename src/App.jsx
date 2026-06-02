import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/img1.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} alt="Hero" className="hero-image" />
        </div>
        <div>
          <h1>Bienvenidos a mi proyeto de React </h1>
          <p>
            Esta es la prueba <code>Numero 1 </code> en <code>React y vite</code>
          </p>
        </div>

        <p>
            Delen like si me quedo bonito el diseñor (no sabia que poner)
        </p>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Este es el boton de like {count}
        </button>
      
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Sobre mi</h2>
          <p>Tengo 18 años, mido 1,90 Metros, mi color favorito es el verde, juego basquetbol, estudio analisis y 
            desarrollo de software en el sena, voy por 4 trismestres y,
             me graduo en noviembre de 2027, tengo planeado omologarme en una universidad
              para hacer poder ser un profesional mas rapido ya que asi saldria con experiencia y trabajo 
              a la vez lo cual me permitiria tener un mejor futuro y mejores oportunidades.</p>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Lista de hobbies</h2>
          <p>Principalmente me gusta pasar mi tiempo escuchando musica, jugando leyendo o 
            basicamente hacer cosas para matar el tiempo, las mas comunes son estas:
          </p>
          <ul>
            <li>
              Escuchar musica,
            </li>
            <li>
              Jugar videojuegos,
            </li>
            <li>
              Leer libros y etc
            </li>
            
          </ul>
        </div>
      </section>
      <footer className="site-footer">
        <div className="footer-inner">
          <p>Gracias por visitar mi proyecto. seguire practicando para mejorar el diseño!</p>
          <div className="footer-links">
            <a href="https://github.com/juan-soto350?tab=repositories" target="_blank" rel="noreferrer">Github de la actividad</a>
            <a href="https://www.sena.edu.co" target="_blank" rel="noreferrer">SENA</a>
            <a href="#center">Volver arriba</a>
          </div>
        </div>
        <p className="footer-note">© 2026 Juan Soto. Todos los derechos reservados.</p> 
      </footer>
    </>
  )
}

export default App
