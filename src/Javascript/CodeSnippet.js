import React, { useEffect } from 'react';

const CodeSnippet = () => {
  // 1.
  function Example() {
    
    let y;
    // console.log(x, y) // undefined undefined
    if (true) {
      var x = 10;
      let y = 10;
      console.log(x, y) // 10 10
    }
    console.log(x, y) // 10 undefined
  }
  // 2.
  const obj = {
    value: 42,
    showArrow: function () {
      setTimeout(() => {
        console.log(this.value);
      }, 1000);
      //Arrow functions do not have their own this. They capture this from the surrounding lexical scope. output - 42
    },
    showNormal: function () {
      setTimeout(function () {
        console.log(this.value);
      }, 1000);
    },
    // Normal functions have their own this, which depends on how the function is called.
    // setTimeout calls the function in global context (or undefined in strict mode).
  };
  obj.showArrow();
  obj.showNormal();
  // 3. This is a subtle JavaScript hoisting and variable shadowing issue.
  var p = 1;
  function outerFn() {
    var p = 2;
    function innterFn() {
      // Inside innerFn, the var p is hoisted to the top of the function with value undefined.
      //  var p;          // hoisted, p = undefined
      p++;                // undefined++ → NaN
      console.log(p);
      var p = 3
      console.log(p)
    }
    innterFn()
    console.log(p)
  }
  // 4.
  // very common interview question about closures and var.
  // var is function-scoped, not block-scoped.
  // So the same i is shared for all iterations.
  // By the time the setTimeout runs (after 1000ms), the loop has already finished and i is 5.  const arr = [1, 2, 3, 4, 5];
  //5 5 5 5 5
  const arr = [1, 2, 3, 4, 5, 6];

  for (var i = 0; i < arr.length; i++) {
    setTimeout(function () {
      console.log(i);
    }, 1000);
  }
  // 5.
  // Use let instead of var
  // Because let is block-scoped, each iteration has its own i.
  for (let i = 0; i < arr.length; i++) {
    setTimeout(function () {
      console.log(i);
    }, 1000);
  }

  // 6 
  //0,1,2,3,4 -> for each IIFE it will create a new context and preserve value of i in its scope
  // frequently asked
  for (var i = 0; i < arr.length; i++) {
    (function (i) {
      setTimeout(function () {
        console.log(i);
      }, 1000);
    })(i); // Pass `i` as an argument to the IIFE
  }
  // “Because var is function-scoped, all timeouts log the final value 5. Using let (block-scoped) or an IIFE gives each iteration its own value, so it logs 0–4.”

  //7 
  // var a = 10; In the browser var attaches to the global object:
  // x is a normal function, so when called in the global context:
  // Inside x, var a = 20 is local, but this.a refers to window.a, which is 10. 
  // y() Same as x, normal function call → this = window.
  // z()
  // Important: z is declared with const.
  // Function declarations are hoisted, but const/let variables are in the TDZ (Temporal Dead Zone) until initialized.
  // You are calling z() before it is initialized.
  // This causes: ReferenceError: Cannot access 'z' before initialization
  // output : 10 10 , ReferenceError
  // x(), y() -> this share global scope z() -> tried to access before initilization

  // var a = 10;
  // // or
  // let b = 10; //let does NOT create a property on the global object.So window.a (or global.a in Node) is undefined.

  // x();
  // y();
  // z();

  // function x() {
  //   var a = 20;
  //   console.log(this.a, this.b);
  // }
  // function y() {
  //   console.log(this.a, this.b);
  // }
  // const z = () => {
  //   console.log(this.a);
  // }

  //8
  // 1st. Enter try block console.log(1) → prints 1
  // return is encountered. Function is about to return, but finally always executes.
  // Code after finally 

  // Never executed because return was already triggered in try.
  function func() {
    try {
      console.log(1)
      return
    } catch (e) {
      console.log(2)
    } finally {
      console.log(3)
    }
    console.log(4)
  }
  func()

  // 9
  function testWeakMap() {
    let obj = { name: 'John' };
    let weakMap = new WeakMap();

    weakMap.set(obj, 'Person');

    console.log('Before nullifying obj:', weakMap.has(obj)); // true

    obj = null;

    setTimeout(() => {
      console.log('After nullifying obj:', weakMap.has(obj)); // false
    }, 1000);
  }

  // 10. Custom sort
  function customSort() {
    
    const input = ["g", "s", 5, 2, "c", "e", 6, 1, "a"];

    // 1. Separate numbers and strings
    const strings = input.filter(x => typeof x === "string");
    const numbers = input.filter(x => typeof x === "number");

    //2. Sort them (customizable) -Takes two items at a time from the array - .sort((a, b) => a.localeCompare(b))
    //2. Strings Sorting Flow - negative → a comes before b, - positive → b comes before a, 0 → keep their order
    //3. Numbers Sorting Flow
    //numbers.sort((a, b) => a - b);
    //     Take two numbers → (a, b)
    // |
    // |-- Compute a - b
    // |       |
    // |       |-- If negative → a comes first
    // |       |-- If positive → b comes first
    // |       |-- If zero → equal
    // |
    // Place sorted

    strings.sort((a, b) => a.localeCompare(b));   // alphabet sort
    numbers.sort((a, b) => a - b);                // ascending number sort

    // 3. Join them back together
    const result = [...strings, ...numbers];
    console.log(result);
  }

  // 11. Smallest Number
  function findSmallest(arr) {
    const result = arr.sort((a, b) => a - b)
    console.log(result[0])
  }

  //Groupby unique key
  function groupBy(arr, key) {
    
    const grouped = arr.reduce((acc, item) => {
      
      const value = item[key];//key value is being index

      if (!acc[value]) {
        acc[value] = [];
      }

      acc[value].push(item);

      return acc;
    }, {});

    // Get unique keys
    const uniqueAgeKeys = Object.keys(grouped);

    console.log("Grouped:", grouped);
    console.log("Unique keys:", uniqueAgeKeys);

    return grouped;
  }



  // Call the function


  // useEffect is a hook function that you call, not assign to.
  useEffect(() => {
    // Example();
    // outerFn();
    //     testWeakMap();
    //     customSort();
    //     let arr = [8,5,3,7,2,1]
    // findSmallest(arr)
    //     groupBy([
    //     { name: 'Alice', age: 25 },
    //     { name: 'Bob', age: 30 },
    //     { name: 'Charlie', age: 25 }
    // ], 'age');
  }, []);

  return (
    <div>
      My React Function Component
    </div>
  );
};

export default CodeSnippet;
