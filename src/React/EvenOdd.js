import React, { useState } from "react";

function EvenOdd() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheck = () => {
    setResult(""); // clear previous result
    if (isNaN(number) || number === "") {
      setResult("Please enter a valid number");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const num = parseInt(number);
      setResult(num % 2 === 0 ? "Even number" : "Odd number");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="even-odd-container">
      <h1 className="title">Even or Odd Checker</h1>
      <input
        className="number-input"
        type="text"
        placeholder="Enter a number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />
      <button className="check-button" onClick={handleCheck}>
        Check
      </button>
      <div className="result-area">
        {loading ? <p>Checking...</p> : <p className="result">{result}</p>}
      </div>
    </div>
  );
}

export default EvenOdd;