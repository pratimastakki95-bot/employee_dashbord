import { resume } from 'react-dom/server';
import './App.css';
import { useEffect } from 'react';
import SearchComponent from './SearchComponent';
import CodeSnippet from './Javascript/CodeSnippet';
import GroupBy from './JSProblem/GroupBy';
import FlattenArray from './JSProblem/FlattenArray.js';
import PalindromeChecker from './JSProblem/PalindromeChecker.js';
import ResultByPath from './JSProblem/ResultByPath.js';
import CurriedSum from './JSProblem/CurriedSum.js';
import StudentSearch from './ProblemConceptBased/StudentSearch.js';
import DebounceSearch from './ProblemConceptBased/DebounceSearch.js';
import DebounceSearch1 from './ProblemConceptBased/DebounceSearch1.js';
import FirstMissingPositive from './JSProblem/FirstMissingPositive.js';
import GuessNumber from './JSProblem/GuessNumber.js';
import Accordian from './React/Accordian.js';
import LeapYearChecker from './React/LeapYearChecker.js';
import Localstorage from './React/Localstorage.js';
import ZigzagString from './React/ZigzagString.js';
import AsteriskValidation from './React/AsteriskValidation.js';
import EvenOdd from './React/EvenOdd.js';
import ChipsInput from './React/ChipsInput.js';
import Table from './React/Table.js';

function App() {
  const URL = "https://catfact.ninja/facts";

  // ✅ Example 1: Voting Eligibility
  function checkVotingEligibility(age) {
    if (typeof age !== "number" || age < 0) {
      return "Invalid age";
    }
    if (age >= 18) {
      return "Eligible to vote";
    } else {
      return "Not eligible to vote";
    }
  }

  // ✅ Example 2: Capitalize First Letter
  function capitalize(sentence) {
    let s = sentence;
    let result = s.charAt(0).toUpperCase() + s.slice(1);
    return result;
  }

  function isPowerOfTwo(n) {
    if (n <= 0) return false;

    while (n % 2 === 0) {
      n = n / 2;
    }

    return n === 1;
  }

  // ✅ Example 4: Chunk Array
  function chunkArray(arr, size) {
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
      console.log(arr.slice(i, i + size))
      result.push(arr.slice(i, i + size));
    }
    return result;
  }

  // ✅ Fetch Example (Runs once on mount)
  const getFacts = async () => {
    const response = await fetch(URL);
    const data = await response.json();
    console.log("🐱 Cat Facts:", data);
  };
  // The path string may contain array in the form of brackets such as result[1] you can simplifies processing by replacing all [ and ] characters with dot based notation.
  // input - "data.result[1].status[0].type" 
  // *converting bracket notation (like result[1]) into dot notation (like result.1)
  //"path.replace(/\[/g, ".") -> data.result[1].status[0].type" → "data.result.1].status.0].type"
  // .replace(/\]/g, "")
  function simplifiesPath(path) {
    // return path.replace(/\[/g, ".").replace(/\]/g, "");
    console.log(path.replace(/\[/g, "."))
    return path.replace(/\[/g, ".").replace(/\]/g, "")
  }
  //Two strings are anagrams if they contain the same characters in the same frequency,
  function isAnagram(str1, str2) {
    str1 = str1.replace(/\s+/g, '').toLowerCase();
    str2 = str2.replace(/\s+/g, '').toLowerCase();
    if (str1.length !== str2.length) return false;
    let sorted1 = str1.split('').sort().join();
    let sorted2 = str2.split('').sort().join()
    return sorted1 === sorted2;
  }
  //* Secret code Shuffler - taking word and shuffling its charachters randomly
  function secretCodeShuffler(text) {
    // Convert text to array of characters
    const arr = text.split('');

    // Fisher-Yates shuffle algorithm
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1)); // pick random index
      [arr[i], arr[j]] = [arr[j], arr[i]]; // swap characters
    }

    return arr.join(''); // join back to string
  }
  // Return the decode shift by applying the shifts to each other "a2b3c1"
  function decodeSecretCode(str) {

    let result = "";
    for (let i = 0; i < str.length; i += 2) {

      const char = str[i];
      const shift = Number(str[i + 1])
      const newCodeChar = char.charCodeAt(0) + shift;
      result += String.fromCharCode(newCodeChar)
    }
    return result;
  }
  //power of 4

  function isPowerOfFour(n) {
    if (n <= 0) return false;
    let power = 0;
    // Keep dividing by 4 while it's divisible by 4
    while (n % 4 === 0) {
      n = n / 4;
      power++;
    }
    return n === 1 ? power : 0;
  }

  function findSmallest(num) {
    let smallest = num[0];
    for (let i = 0; i < num.length; i++) {
      if (num[i] < smallest) {

        smallest = num[i]
      }
    }
    //  let arr =  num.sort()
    // return arr[0];
    return smallest;
  }

  function findLargest(num) {
    let largest = num[0];
    for (let i = 0; i < num.length; i++) {
      if (num[i] > largest) {
        largest = num[i]
      }
    }
    //  let arr =  num.sort()
    // return arr[0];
    return largest;
  }
  const alphabet = []
  for (let i = 65; i <= 90; i++) {
    alphabet.push(String.fromCharCode(i));
  }

  function countEvenNumber(num) {
    let countArr = num.filter((n) => n % 2 === 0)
    console.log(countArr?.length, "countArr")
  }


  function loopATOZ() {
    for (let i = 65; i <= 90; i++) {   // 65 = 'A', 90 = 'Z'
      console.log("Loop A To Z", String.fromCharCode(i));
    }
  }

  const myObject = {
    name: "Test",
    getFunctionName: function () {
      // console.log(this.name);
    },
    getArrowFunctionName: () => {
      // console.log(this.name);// undefined
    },
    updateArrowFunctionScope: function () {
      const innerArrowFunction = () => {
        // console.log(this.name);
      }
      innerArrowFunction();
    },
  };
  myObject.getFunctionName();
  myObject.getArrowFunctionName();
  myObject.updateArrowFunctionScope();

  function outer() {
    console.log(a);
    var a = 10;
    function inner() {
      console.log(a);
      return 10;
      function a() {
        var a = 10
      }
    }
    inner();
  }


  useEffect(() => {
    for (let i = 1; i <= 3; i++) {
      debugger
      setTimeout(() => console.log(i), 1000);
    }
    for (var i = 1; i <= 3; i++) {
      debugger
      setTimeout(() => console.log(i), 1000);
    }
    // 🔹 Run your functions here:
    // console.log("Voting:", checkVotingEligibility(10));
    // console.log("Capitalize:", capitalize("pratibha mastud"));
    // console.log("Chunk Array 1:", chunkArray([1, 2, 3, 4], 2));
    // console.log("Chunk Array 2:", chunkArray([1, 2, 3, 4, 5], 2));
    // console.log("simplifiesPath", simplifiesPath("res.result[1].data[0].type"))
    // console.log(isAnagram("Debit Card", "Bad Credit")); // ✅ true
    // console.log(isAnagram("listen", "silent"));  // ✅ true
    // console.log(isAnagram("hello", "world"));    // ❌ false
    // console.log(secretCodeShuffler("pratibha"));
    // console.log(secretCodeShuffler("secret code shuffler"));
    // console.log(decodeSecretCode("a2b3c1"));
    // console.log(isPowerOfFour(16)); // ✅ true (4^2)
    // console.log(isPowerOfFour(64)); // ✅ true (4^3)
    // console.log(isPowerOfFour(8));  // ❌ false (not power of 4)
    // console.log(isPowerOfFour(1));  // ✅ true (4^0)
    // console.log(findSmallest([-5, 2, -3, 4]));
    // console.log(findLargest([5, 40, 3, 2]));
    // console.log(alphabet);
    // console.log(countEvenNumber([1,3,2,5,4,8,9]))
    // loopATOZ()
    // console.log([10, -1, 2].sort()); //Convert numbers to strings: ["10", "-1", "2"] , 1.Compare "-1" → first character "-" comes before "1" → "-1" is first , 2.Then "10" → "1" comes before "2" → "10" next
    // let a = 0;
    // a = ++a + a++ + --a + a--;
    // console.log(a);
    // outer();
    // ________________________

  }, []);


  return (
    <div className="App">
      {/* <SearchComponent /> */}
      {/* <CodeSnippet /> */}
      {/* <GroupBy />  */}
      {/* <FlattenArray /> */}
      {/* <PalindromeChecker /> */}
      {/* <ResultByPath/> */}
      {/* <CurriedSum /> */}
      {/* <StudentSearch /> */}
      {/* <DebounceSearch /> */}
      {/* <DebounceSearch1 /> */}
      {/* <FirstMissingPositive /> */}
      {/* <GuessNumber/> */}
      {/* <Accordian /> */}
      {/* <LeapYearChecker /> */}
      {/* <Localstorage /> */}
      {/* <ZigzagString /> */}
      {/* <AsteriskValidation /> */}
      {/* <EvenOdd /> */}
      {/* <ChipsInput /> */}
      <Table />
    </div>
  );
}

export default App;
