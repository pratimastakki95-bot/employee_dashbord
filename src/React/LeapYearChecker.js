import React, { useState } from "react";
import './accordian.css';

const LeapYearChecker = () => {
    const [year, setYear] = useState("");
    const [result, setResult] = useState("");
    const [error, setError] = useState("");

    const checkLeapYear = () => {
        if (!year) {
            setError("Please enter a year");
            setResult("");
            return;
        }

        const y = parseInt(year, 10);

        if (isNaN(y) || y <= 0) {
            setError("Please enter a valid year");
            setResult("");
            return;
        }

        setError("");

        const isLeap =
            (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

        setResult(
            isLeap
                ? `${y} is a Leap Year ✅`
                : `${y} is NOT a Leap Year ❌`
        );
    };

    const reset = () => {
        setYear("");
        setResult("");
        setError("");
    };
    const handleCheck = () => {
        //check empty
        if (!year) {
            setError("Please enter year!")
            setResult(year)
            return;
        }
        const y = parseInt(year, 10)
        //check empty
        if (isNaN(y) || y <= 0) {
            setError("Please enter valid year!")
            setResult(year);
            return;
        }
        setError("");
        const isLeap = (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
        setResult( isLeap ? `${y} is a Leap Year` : `${y} is not Leap Year.`)
    }
    const handleReset = () => {
        setYear('');
        setError('');
        setResult('');
    }
    return (
        <div className="leap-container">
            <h2>Leap Year Checker</h2>

            <input type="number" placeholder="Enter a year" onChange={(e) => setYear(e.target.value)} />
            <div>{result} {error}</div>
            <br></br>
            <div>
                <button onClick={handleCheck}>Check</button> <button onClick={handleReset}>reset</button>
            </div>
        </div>
    );
};

export default LeapYearChecker;
