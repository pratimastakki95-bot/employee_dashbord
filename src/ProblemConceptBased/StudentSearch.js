import React, { useState, useRef } from "react";

/* ===== Debounce ===== */
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/* ===== Throttle ===== */
function throttle(fn, limit) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      fn(...args);
    }
  };
}

const studentsData = [
  "Aarav", "Ananya", "Rohit", "Rahul", "Riya",
  "Sneha", "Amit", "Pooja", "Karan", "Neha",
  "Vikas", "Priya", "Suresh", "Nisha", "Manish",
  "Kavita", "Deepak", "Simran", "Arjun", "Meena"
];

const StudentSearch = () => {
  const [students, setStudents] = useState(studentsData);
  const [search, setSearch] = useState("");

  // Filter logic
  const filterStudents = (value) => {
    const result = studentsData.filter(name =>
      name.toLowerCase().includes(value.toLowerCase())
    );
    setStudents(result);
  };

  // Debounced filter (API-like)
  const debouncedFilterRef = useRef(
    debounce(filterStudents, 400)
  );

  // Throttled input handler
  const throttledInputRef = useRef(
    throttle((value) => {
      setSearch(value);
      debouncedFilterRef.current(value);
    }, 200)
  );

  return (
    <div style={{ padding: "20px", maxWidth: "300px" }}>
      <h3>Student Search</h3>

      <input
        type="text"
        placeholder="Search by name"
        value={search}
        onChange={(e) =>
          throttledInputRef.current(e.target.value)
        }
        style={{ width: "100%", padding: "8px" }}
      />

      <ul>
        {students.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </div>
  );
};

export default StudentSearch;
