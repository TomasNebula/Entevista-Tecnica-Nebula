export default function App() {
  return (
    <div className="container" style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Frontend Challenge: Star Wars API</h1>
      <p>
        The goal is to consume the <a href="https://swapi.dev/" target="_blank" rel="noreferrer">Star Wars API (SWAPI)</a> or any similar public API.
      </p>

      <h2>Instructions</h2>
      <ul>
        <li>Fetch data for "People" (Characters).</li>
        <li>Display the characters in a grid of cards ("tarjeticas").</li>
        <li>Each card should show at least: Name, Height, Mass.</li>
        <li>Css: Vas a generar cartas que se ajusten al tamaño que ocupa su contenido. Estas deben tener un fondo color blanco, 10px de curvatura en las esquinas y una sombra paralela para que se puedan visibilizar  Debes lograr hacer que las cartas tengan dos contenedores internos separados verticalmente por 16px.  En el primer contenedor Pondrás el nombre del personaje en bold y en negro y justo debajo su género en negro al 50% de opacidad.En el segundo contenedor pondrás los datos generales del personaje usando clave y valor, ejemplo: Heitgh: 172</li>
        <li>(Optional) Handle loading states and errors.</li>
      </ul>

      <div className="character-grid">
        {/* TODO: Render your character cards here */}
        <p>Implementation pending...</p>
      </div>
    </div>
  )
}
