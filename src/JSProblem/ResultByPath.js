import React from "react";

export default function ResultByPath() {
  // Function to get nested value using a path string
 const getResultByPath = (path, obj) => {
  let result = path.split(".").reduce((acc, key) => {
    console.log(acc?.[key]);  // just for debugging
    return acc?.[key];        // MUST return
  }, obj);

  return result;
};

// function removeDuplicates(arr) {
//   return arr.filter((item, index) => {
//     console.log(item, "→", arr.indexOf(item) === index); // debugging
//     return arr.indexOf(item) === index;  // MUST return
//   });
// }
// 🧠 Step-by-step Execution
// 🔸 Step 1 — item = 1, index = 0

// arr.indexOf(1) → 0
// Current index = 0
// 👉 0 === 0 → true → KEEP

// 🔸 Step 2 — item = 2, index = 1

// arr.indexOf(2) → 1
// Current index = 1
// 👉 1 === 1 → true → KEEP

// ❗ Step 3 — item = 2 again, index = 2

// arr.indexOf(2) → STILL 1
// (Because first time 2 appears is at index 1)

// Current index = 2
// 👉 1 === 2 → false → REMOVE DUPLICATE

// This is the key logic:

// ➤ Duplicate’s first index ≠ duplicate’s current index

// so filter removes it.

// 🔸 Step 4 — item = 3, index = 3

// arr.indexOf(3) → 3
// 👉 3 === 3 → true → KEEP

function removeDuplicates(arr) {
  return arr.reduce((acc, item) => {
    if (!acc.includes(item)) acc.push(item);
    return acc;
  }, []);
}


  const path = "data.results.status";

  const obj = {
    data: {
      results: {
        status: "completed",
        error: "",
      },
    },
  };

  const output = getResultByPath(path, obj); // "completed"
  const outputRemoveDuplicates = removeDuplicates([1, 2, 2, 3, 4, 4]);
  return (
    <div style={{ fontFamily: "Arial", padding: "10px" }}>
      <h3>Get Result by Path</h3>

      <p><strong>Path:</strong> {path}</p>

      <p><strong>Output:</strong> {output}</p>
       <h3>Remove Duplicates</h3>
      <p><strong>{outputRemoveDuplicates}</strong></p>
    </div>
  );
}
