import React, { useEffect } from "react";

export default function GroupBy() {
  // Your groupBy function
  function groupBy(arr, key) {
    const grouped = arr.reduce((acc, item) => {
        
      const value = item[key];

      if (!acc[value]) {
        acc[value] = [];
      }
      

      acc[value].push(item);

      return acc;
    }, {});

    console.log("Grouped:", grouped);
    return grouped;
  }

  const data = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 25 }
  ];

  useEffect(() => {
    const result = groupBy(data, "age");
    console.log(result);
  }, []);

  return (
    <div>
      <div>GroupBy Example: {JSON.stringify(groupBy(data, "age"), null, 2)}</div>
    </div>
  );
}
