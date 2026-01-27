import React, { useState } from "react";

function FirstMissingPositive() {
    const [nums, setNums] = useState([3, 4, -1, 1]);
    const [result, setResult] = useState(null);

    function firstMissingPositive(arr) {
        let numsCopy = [...arr]; // avoid mutating state directly
        let n = numsCopy.length;

        // Step 1: place each number at its correct index
        for (let i = 0; i < n; i++) {
            console.log("before swap", numsCopy)
            while (
                numsCopy[i] > 0 &&
                numsCopy[i] <= n &&
                numsCopy[numsCopy[i] - 1] !== numsCopy[i]
            ) {
                // swap
                [numsCopy[numsCopy[i] - 1], numsCopy[i]] = [
                    numsCopy[i],
                    numsCopy[numsCopy[i] - 1],
                ];

            }
        }

        //         function firstMissingPositive(nums) {
        //   nums = nums.filter(n => n > 0); // keep only positive numbers
        //   nums.sort((a, b) => a - b);

        //   let startvalue = 1;

        //   for (let i = 0; i < nums.length; i++) {
        //     if (nums[i] === startvalue) {
        //       startvalue++;
        //     } else if (nums[i] > startvalue) {
        //       return startvalue;
        //     }
        //   }

        //   return startvalue;
        // }
        // Step 2: find the first missing positive  
        for (let i = 0; i < n; i++) {
            
            if (numsCopy[i] !== i + 1) {
                
                return i + 1;
            }
        }
        return n + 1;
    }

    const handleClick = () => {
        const answer = firstMissingPositive(nums);
        setResult(answer);
    };

    return (
        <div>
            <h2>First Missing Positive</h2>
            <p>Array: [{nums.join(", ")}]</p>
            <button onClick={handleClick}>Find</button>
            {result !== null && <p>Result: {result}</p>}
        </div>
    );
}

export default FirstMissingPositive;
