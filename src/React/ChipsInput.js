import React, { useState } from "react";

function ChipsInput() {
  const [chips, setChips] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleKeyDown = (e) => {
    addChip(e.target.value.trim());
  };

  const addChip = (value) => {
    if (!value) return;
    if (chips.includes(value)) return;
    setChips((prevChips) => [...prevChips, value]);
    setInputValue("");
  };

  const removeChip = (chipToRemove) => {
    setChips((prevChips) =>
      prevChips.filter((chip) => chip !== chipToRemove)
    );
  };

  return (
    <div className="main-container">
      <h2>Chips Input</h2>

      <div className="chips-container">
        {chips.map((chip) => (
          <div key={chip} className="chip">
            {chip}
            <span
              className="close-btn"
              onClick={() => removeChip(chip)}
            >
              &times;
            </span>
          </div>
        ))}

        <input
          type="text"
          placeholder="Type a chip and press Enter"
          className="input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  );
}

export default ChipsInput;
