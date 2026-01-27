import React, { useState } from "react";

function ZigzagString() {
 const [userInput,setUserInput]= useState('');
  const [result,setUserResult]= useState('');

 const handleSubmit = () => {
        const arr = userInput.split(",");
        let result = arr.map((item , index) => 
            index % 2 === 0 ? item :item.split("").reverse().join("")
        );
        setUserResult(result.join(","));
 }

 const handleReset = () => {
    setUserInput("");
     setUserResult("");
 }
  return (
    <div>
      <h3>Array to Zigzag sting</h3>
      <div style={{ display: "flex" ,flexDirection: "column" , justifyContent:"center", alignItems: "center"}}>
        <input value={userInput} style={{width: "250px", padding: "10px", borderRadius: "4px", border:"1px solid grey"}}
        onChange={(e) => setUserInput(e.target.value)} 
        placeholder="Enter any srings with comma separate." />
        <h4> Output:{result} </h4>
        <button onClick={handleSubmit} style={{width :"150px",marginTop:"10px", padding: "5px" , borderRadius: "2px"}}>Submit</button>
        <button  style={{width :"150px", padding: "5px" ,marginTop:"10px" , borderRadius: "2px"}} onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}

export default ZigzagString;