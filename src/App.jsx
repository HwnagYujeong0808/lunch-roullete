import { foods } from "./data";

function App() {
  return (
    <div>
      <h1>Lunch Roulette</h1>
      <ul>
        {foods.map((food, i) => (
          <li key={i}>{food}</li>
        ))}
      </ul>
      <button>Spin</button>
    </div>
  );
}

export default App;