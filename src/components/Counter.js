
import { useState } from "react";
import "./Counter.css"

function Counter() {
   const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };
const decrement = () => {
    setCount(count - 1);
    
  };
  const reset = () => {
    setCount(0);
  };

  return (
    <section className="card">
      <h2>Counter</h2>
      <p className="card1">Here your count  values</p>
   <div className="card-value">
      <h1>{count}</h1>
  </div>
      <div className="buttons">
        <button onClick={increment}>
           + Increment
        </button>

        <button onClick={decrement}>
          - Decrement
        </button>

        <button className="button1" onClick={reset}>
          Reset
        </button>
      </div>

      {count === 0 && (
        <p className="message">
          Minimum limit reached
        </p>
      )}

    </section>
  );
}

export default Counter;
