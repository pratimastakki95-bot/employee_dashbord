// function createAuth() {
//     let token = null; // private variable

//     return {
//         login(value) { token = value; },
//         logout() { token = null; },
//         getToken() { return token; }
//     };
// }

// const auth = createAuth();
// auth.login("abc123");

// console.log(auth.getToken()); // "abc123"
// console.log(auth.token); // undefined (private!)
// ___________________________________________________________________
// function createCounter() {
//   let count = 0;

//   return function () {
//     count++;
//     console.log("Click:", count);
//   };
// }

// const counter = createCounter();

// // Every call remembers previous value
// counter(); // 1
// counter(); // 2
// counter(); // 3
// _____________________________________________________________________________
// Real-World Debounce Example: Auto-Saving Form Data
// You don’t want to save on every keystroke.
// You want to save after the user stops typing for 1 second.
// function debounce(callback, delay) {
//   let timerId;   // closure variable

//   return function (...args) {
//     clearTimeout(timerId);

//     timerId = setTimeout(() => {
//       callback(...args);
//     }, delay);
//   };
// }
// __________________________________________________________________________________
import React, { useState, useCallback } from "react";
import useDebounce from "./UseDebounce";

export default function SearchComponent() {
  const [query, setQuery] = useState("");

  const debouncedSearch = useDebounce(
    useCallback((value) => {
      console.log("API call with:", value);
    }, []),
    600
  );

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value);
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Debounced Search Example</h3>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Type here..."
        style={{ padding: 10, width: 300 }}
      />
    </div>
  );
}
