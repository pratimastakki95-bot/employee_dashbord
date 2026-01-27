import React, { useState, useCallback } from "react";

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

// Debounce utility
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function DebounceSearch1() {
  const [query, setQuery] = useState("");
  const [filteredList, setFilteredList] = useState(students);

  // Search / API function
  const fetchResults = (searchValue) => {
    console.log("API call:", searchValue);

    const filtered = students.filter((name) =>
      name.toLowerCase().includes(searchValue.toLowerCase())
    );

    setFilteredList(filtered);
  };

  // Debounced function (memoized)
  const debouncedSearch = useCallback(
    debounce(fetchResults, 500),
    []
  );

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={handleChange}
      />

      {/* Filtered Result */}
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

export default DebounceSearch1;
