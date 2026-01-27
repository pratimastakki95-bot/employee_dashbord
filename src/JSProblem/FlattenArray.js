import React, { useEffect, useState } from "react";

export default function FlattenArray() {
  // Flattening an array is the process of transforming an array with nested arrays into one flat array 
  // containing all elements.

  //forEach only loops over the current array level.
  // Recursion is what allow deeper
  // Recursion is 
  //  if (Array.isArray(item)) {
  //       result = result.concat(flattenArray(item));
  //     } 
  // Resursion call happens when a function call itself inside its own body.
  // Resursion call happens when iteam is array.
  function flattenArray(arr) {
    let result = [];
    // arr.forEach(item => {
    //   if (Array.isArray(item)) {
    //     result.push(...flattenArray(item)); 
    //   } else {
    //     result.push(item);
    //   }
    // });
    for (let item of arr) {
      console.log("item:-", item)

      if (Array.isArray(item)) {
        result = result.concat(flattenArray(item));
        console.log("result:-", result, flattenArray(item))

      } else {
        result.push(item);
      }
    }

    return result;
  }

  const [output, setOutput] = useState([]);

  useEffect(() => {
    const data = [1, [2, [3, 4], 5], 6];
    const flattened = flattenArray(data);
    console.log("Flattened:", flattened);
    setOutput(flattened);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Flatten Array Example</h2>

      <p><b>Original:</b> [1, [2, [3, 4], 5], 6]</p>

      <p><b>Flattened Output:</b> {JSON.stringify(output)}</p>
    </div>
  );
}
