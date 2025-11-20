 import React,{useState} from 'react'
import Buttons from './Buttons';
import axios from 'axios';

function AcademicUnit() {

    const [academicCode, setAcademicCode] = useState('');
    const [academicName, setAcademicName] = useState('');
    const [academicType, setAcademicType] = useState('');

 const saveAcademicUnit = () => {
    // alert(`Academic Unit Saved: \n Program Code: ${code} \n Program Name: ${name} \n Unit Type: ${unitType}`);
    // setAcademicCode('');
    // setName('');
    // setUnitType('');

    axios.post("http://localhost:8082/api/academicUnit/save",
        {
            code: academicCode,
            name: academicName,
            type: academicType
        }).then((response) => {
            console.log(response.data);
            alert("Academic Unit saved successfully!");
            setAcademicCode('');
            setAcademicName('');
            setAcademicType('');
        }).catch((error) => {
            alert("There was an error saving the academic unit!", error);
        });
 }

  return (
    <div>
        <h1>Academic Unit Component</h1>
         <div>
            <label> Program Code:</label>
            <input type="text" value={academicCode} onChange={e => setAcademicCode(e.target.value)} placeholder='Enter Program Code' />
        </div>
        <div>
            <label> Program Name:</label>
            <input type="text" value={academicName} onChange={e => setAcademicName(e.target.value)} placeholder='Enter Program Name' />
        </div>
        <div>
            <select value={academicType} onChange={e => setAcademicType(e.target.value)}>
                <option>Select Academic Unit</option>
                <option>PROGRAMME</option>
                <option>FACULT</option>
                <option>DEPARTMENT</option>
            </select>
        </div>
        <div>
            <Buttons label='Submit Academic Unit' clickMe={saveAcademicUnit} />
        </div>
    </div>
  )
}

export default AcademicUnit