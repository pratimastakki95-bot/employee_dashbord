import React, { useState } from "react";

export default function GuessNumber() {
  // Random number between 1 and 100
  const [targetNumber] = useState(() => Math.floor(Math.random() * 100) + 1);
  
  const [guess, setGuess] = useState(""); // Stores user input
  const [message, setMessage] = useState(""); // Feedback message
  const [attempts, setAttempts] = useState(0); // Track attempts
  const [isGameOver, setIsGameOver] = useState(false);

  // Handle user input
  const handleChange = (e) => {
    setGuess(e.target.value);
  };

  // Handle guess submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const numericGuess = parseInt(guess);
    if (isNaN(numericGuess) || numericGuess < 1 || numericGuess > 100) {
      setMessage("Please enter a number between 1 and 100.");
      return;
    }

    setAttempts(prev => prev + 1);

    if (numericGuess === targetNumber) {
      setMessage(`🎉 Congratulations! You guessed the number in ${attempts + 1} attempts.`);
      setIsGameOver(true);
    } else if (numericGuess < targetNumber) {
      setMessage("⬆️ Too low! Try a higher number.");
    } else {
      setMessage("⬇️ Too high! Try a lower number.");
    }

    setGuess(""); // Clear input
  };

  // Restart game
  const handleRestart = () => {
    window.location.reload(); // Simple way to restart
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Guess the Number Game</h2>
      <p>Guess a number between 1 and 100!</p>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={guess}
          onChange={handleChange}
          disabled={isGameOver}
          min="1"
          max="100"
          style={{ padding: "5px", width: "80px" }}
        />
        <button type="submit" disabled={isGameOver} style={{ marginLeft: "10px" }}>
          Guess
        </button>
      </form>

      <p style={{ marginTop: "10px" }}>{message}</p>
      <p>Attempts: {attempts}</p>
        <p>Guessed number is : {targetNumber}</p>
      {isGameOver && (
        <button onClick={handleRestart} style={{ marginTop: "10px" }}>
          Restart Game
        </button>
      )}
    </div>
  );
}
