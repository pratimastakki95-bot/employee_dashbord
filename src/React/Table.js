import React from 'react';
import { useState, useEffect } from 'react'

function Table() {
  const [list, setList] = useState([]);
    const [output, setOutput] = useState({});

  const styles = {
    main: {
      padding: '20px',
    },
    title: {
      color: '#5C6AC4'
    },
  };
  
  async function getListOfData() {
    
    const response = await fetch("https://627a51df4a5ef80e2c180fcf.mockapi.io/tabble/api/v1/Cards");
    const data = await response.json();
    setList(data)
  }
  
  useEffect(() => {
    getListOfData();
  },[]);

  return (
    <div style={styles.main}>
      <h3>{output}</h3>
     <div class="">
        <table>
          <th styles={{ width:"200px"}}>Sr no.</th><th styles={{ width:"100px"}}>FirstName</th><th styles={{ width:"100px"}}>Last Name</th>
          <tbody>
           {list.map((item, index) => {
             <tr>
               <td>{item.id}</td>
              <td>{item.age}</td>
              <td>{item.FirstName}</td>
          </tr>
           })
             
           } 
          </tbody>
        </table>
      
    </div>
      
    </div>
  )
}

export default Table;

