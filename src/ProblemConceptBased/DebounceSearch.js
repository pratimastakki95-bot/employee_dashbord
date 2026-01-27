import React, { useRef, useState } from "react";

/* ---------- Debounce Function ---------- */
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

function DebounceSearch() {
  // 🔹 Original list
  const students = [
    "Rahul",
    "Rohit",
    "Ramesh",
    "Sneha",
    "Priya",
    "Amit",
    "Anjali",
    "Suresh",
  ];

  const [filteredList, setFilteredList] = useState(students);

  // 🔹 Debounced filter logic
  // We use useRef here to store the debounced function so it persists across renders without being recreated, which prevents the debounce timer from resetting on every render.
  const debouncedSearchRef = useRef(
    debounce((value) => {
      const filtered = students.filter((name) =>
        name.toLowerCase().includes(value.toLowerCase())
      );

      setFilteredList(filtered);
    }, 6000)
  );

  // 🔹 Input handler
  const handleChange = (e) => {
    debouncedSearchRef.current(e.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Debounce Search</h3>

      <input
        type="text"
        placeholder="Search student..."
        onChange={handleChange}
        style={{ padding: "8px", width: "200px" }}
      />

      {/* 🔹 Filtered Result */}
      <ul style={{ marginTop: "15px" }}>
        {filteredList.length > 0 ? (
          filteredList.map((name, index) => (
            <li key={index}>{name}</li>
          ))
        ) : (
          <li>No results found</li>
        )}
      </ul>
    </div>
  );
}

export default DebounceSearch;
