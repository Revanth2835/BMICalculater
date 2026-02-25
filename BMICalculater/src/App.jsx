import React, { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [bmi, setBmi] = useState(0);
  const [message, setMessage] = useState("");

  let calcBmi = (e) => {
    e.preventDefault();
    if (weight === 0 || height === 0) {
      alert("Please enter a valid weight and height");
    } else {
      let bmi = (weight / (height * height)) * 703;
      setBmi(bmi.toFixed(1));
      if (bmi < 18.5) {
        setMessage(" You are Underweight");
      } else if (bmi >= 18.5 && bmi < 25) {
        setMessage("You are healthy");
      } else {
        setMessage(" You are Overweight");
      }
    }
  };
  const reload = () => {
    window.location.reload();
  };
  return (
     <div className="main-container">
    <div className="form-container">
      <h1>BMI Calculator</h1>

      <form onSubmit={calcBmi}>
        <div>
          <label>Weight (lbs)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
          />
        </div>

        <div>
          <label>Height (inches)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
          />
        </div>

        <div className="btn-group">
          <button type="submit">Calculate BMI</button>
          <button type="button" onClick={reload}>
            Reload
          </button>
        </div>
      </form>

      <h2>Your BMI is: {bmi}</h2>
      <p>{message}</p>
    </div>
  </div>
  );
}

export default App;
