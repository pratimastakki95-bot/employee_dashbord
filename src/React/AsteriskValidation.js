import React, { useState } from "react";

function AsteriskValidation() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('')
  const [error, setError] = useState({});

  const handleClick = () => {
    debugger
    let errors = {};
    if (!firstName) {
      debugger
      errors.firstname = "Firstname is Required.";
    }
    if (!lastName) {
      debugger
      errors.lastName = "LastName is Required.";
    }
    setError(errors);
  }

  return (
    <div>
      <h3>Asterisk Validation</h3>
      <div style={{display:"flex" , flexDirection:"column", padding:"30px", width:"400px", alignItems:"baseline", textAlign:"left"}}>
        <label>Firstname <span style={{color:"red"}}>*</span>:</label>
        <input type="text" name="firstname" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
        {error.firstname &&
          <label style={{color:"red"}}>{error.firstname}</label>
        }
        <br></br>
        <label>Lastname <span style={{color:"red"}}>*</span>:</label>
        <input type="text" name="lastname" value={lastName} onChange={(e) => setLastName(e.target.value)} />
        {error.lastName &&
          <label style={{color:"red"}}>{error.lastName}</label>
        }
        <button onClick={handleClick}>Submit</button>
      </div>
    </div>
  );
}

export default AsteriskValidation;