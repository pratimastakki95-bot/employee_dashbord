import React, { useEffect, useState } from "react";

export default function PalindromeChecker() {

  // Corrected & working palindrome function
  function validatePalindrome(str) {
    
    // 1️⃣ Remove unwanted characters (keep only letters & numbers)
    const cleaned = str.replace(/[^a-z0-9]/gi, "").toLowerCase();

    // 2️⃣ Reverse the cleaned string
    const reversed = cleaned.split("").reverse().join("");

    // 3️⃣ Compare cleaned vs reversed
    return cleaned === reversed;
  }

  const [result, setResult] = useState(null);

  useEffect(() => {
    const output = validatePalindrome("race a car");
    console.log("Is Palindrome:", output);
    setResult(output);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Palindrome Validation</h2>

      <p><b>Input:</b> "race a car"</p>
      <p><b>Is Palindrome?</b> {result ? "Yes" : "No"}</p>
    </div>
  );
}
