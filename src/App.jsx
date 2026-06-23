import { useState } from "react";

import "./App.css";

function App() {
  const [temp, setTemp] = useState(12);

  const increaseTemp = () => {
    setTemp(temp + 1);
  };

  const decreaseTemp = () => {
    setTemp(temp - 1);
  };

  return (
    <div>
      <section className={temp > 6 ? "warm-weather" : "cold-weather"}>
        <main>
          <div className="left-side side">
            <img src="./public/sun.png" alt="icon for weather" />
            <h1>{`${temp}°C`}</h1>
          </div>

          <div className="right-side side">
            <button className="increase" onClick={() => increaseTemp()}>
              Increase
            </button>
            <button className="decrease" onClick={() => decreaseTemp()}>
              Decrease
            </button>
          </div>
        </main>
      </section>
    </div>
  );
}

export default App;
