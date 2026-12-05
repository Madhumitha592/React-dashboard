import  { useState } from "react";
import "./Counter.css"

function RandomNumber() {
 const [number, setNumber] = useState(null);
  const generateNumber = () => {
    const random = Math.floor(Math.random() * 100) + 1;

    setNumber(random);
  };

  return (
    <div className="random-card">
      <h2>Random Number Generator</h2>
      <p>Numbers generate Between 1 to 100</p>
       <div className="random-number">
        {number === null? "No number generated yet": number}
      </div>

      <button onClick={generateNumber}>
        Generate Random Number
      </button>


    </div>
  );
}

export default RandomNumber;
