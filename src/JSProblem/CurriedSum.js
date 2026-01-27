import React from "react";

export default function CurriedSum() {
  // ---------------------------
  // 1. curry() IMPLEMENTATION
  // ---------------------------
  // function curry(fn) {
  //   
  //   return function curried(...args) {
  //       
  //     // If enough arguments collected → call original function
  //     if (args.length >= fn.length) {
  //       
  //       return fn(...args);
  //     }

  //     // Otherwise collect more arguments
  //     return function (...nextArgs) {
  //       
  //       return curried(...args, ...nextArgs);
  //     };
  //   };
  // }

  // ---------------------------
  // 2. simple function to curry
  // ---------------------------
  function sum(a, b, c) {
    return a + b + c;
  }
  // const curriedSum = curry(sum);


  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Curry Function Example</h2>

      <p><b>Check the console</b> to see the output of curried function calls.</p>

    </div>
  );
}
