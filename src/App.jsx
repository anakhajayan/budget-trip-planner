import { useState } from "react";
import "./App.css";

function App() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [budget, setBudget] = useState("");
  const [days, setDays] = useState("");
  const [result, setResult] = useState(null);

  // Inside App.jsx
  const planTrip = async () => {
    // Simulate API call
    const data = calculateTrip({ from, to, budget: Number(budget), days: Number(days) });
    setResult(data);
  };

  function calculateTrip({ from, to, budget, days }) {
    const travel = budget * 0.3;
    const stayTotal = budget * 0.3;
    const foodTotal = budget * 0.2;
    const activities = budget * 0.2;

    const stayPerDay = stayTotal / days;
    const foodPerDay = foodTotal / days;

    const itinerary = [];
    for (let i = 1; i <= days; i++) {
      itinerary.push(`Day ${i}: Explore ${to}`);
    }

    return {
      travel,
      stay: stayTotal,
      food: foodTotal,
      activities,
      stayPerDay,
      foodPerDay,
      itinerary
    };
  }

  return (
    <div className="App" style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Budget Trip Planner</h1>
      <input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="From" />
      <input value={to} onChange={(e) => setTo(e.target.value)} placeholder="To" />
      <input
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
        placeholder="Budget"
        type="number"
      />
      <input
        value={days}
        onChange={(e) => setDays(e.target.value)}
        placeholder="Days"
        type="number"
      />
      <button onClick={planTrip} style={{ marginTop: "10px", padding: "10px 20px" }}>
        Plan Trip
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>Trip Plan</h3>
          <p>Travel: ₹{result.travel}</p>
          <p>Stay: ₹{result.stay}</p>
          <p>Food: ₹{result.food}</p>
          <p>Activities: ₹{result.activities}</p>
          <h4>Itinerary:</h4>
          {result.itinerary.map((day, idx) => (
            <p key={idx}>{day}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
