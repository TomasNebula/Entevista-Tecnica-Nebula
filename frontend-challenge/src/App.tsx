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
        <li>Style the application using CSS or your preferred method.</li>
        <li>(Optional) Handle loading states and errors.</li>
      </ul>

      <div className="character-grid">
        {/* TODO: Render your character cards here */}
        <p>Implementation pending...</p>
      </div>
    </div>
  )
}
