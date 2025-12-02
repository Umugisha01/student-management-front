import React,{useEffect, useState} from 'react'
import Buttons from './Buttons';
import axios from 'axios';

function AcademicUnit() {

    const [academicCode, setAcademicCode] = useState('');
    const [academicName, setAcademicName] = useState('');
    const [academicType, setAcademicType] = useState('');

    const [creatingProgram, setCreatingProgram] = useState(true);

    const [programList, setProgramList] = useState([]);

    const [selectedProgramCode, setSelectedProgramCode] = useState('');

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

 const fetchPrograms = () => {
    axios.get("http://localhost:8082/api/academicUnit/findByType?type=PROGRAMME")
    .then((response) => {
        setProgramList(response.data);
    }).catch((error) => {
        alert("There was an error fetching the programs!", error);
    });
 }

 const saveFaculty = () =>{

     axios.post(`http://localhost:8082/api/academicUnit/parentOrChild?parentCode=${selectedProgramCode}`,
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

  useEffect(() => { 
    fetchPrograms();
  }, []);

  return (
    <>
    { creatingProgram  ? (
    <div>
        <h1>PROGRAMME</h1>
         <div>
            <label> Program Code:</label>
            <input type="text" value={academicCode}  onChange={e => setAcademicCode(e.target.value)} placeholder='Enter Program Code' />
        </div>
        <div>
            <label> Program Name:</label>
            <input type="text" value={academicName} onChange={e => setAcademicName(e.target.value)} placeholder='Enter Program Name' />
        </div>
        <div>
            <select value={academicType} onChange={e => setAcademicType(e.target.value)}>
                <option>Select Academic Unit</option>
                <option>PROGRAMME</option>cd
                <option>FACULTY</option>
                <option>DEPARTMENT</option>
            </select>
        </div>
        <div>
            <Buttons label='Submit Academic Unit' clickMe={saveAcademicUnit} />
        </div>
        <div>
            <span>Want to create Faculty instead?</span> <Buttons label='Create Faculty' clickMe={() => setCreatingProgram(false)} />
        </div>
    </div>
    ) : (
    <div>
        <h1>FACULTY</h1>
         <div>
            <label> Faculty Code:</label>
            <input type="text" value={academicCode}  onChange={e => setAcademicCode(e.target.value)} placeholder='Enter Program Code' />
        </div>
        <div>
            <label> Faculty Name:</label>
            <input type="text" value={academicName} onChange={e => setAcademicName(e.target.value)} placeholder='Enter Program Name' />
        </div>
        <div>
            <select value={academicType} onChange={e => setAcademicType(e.target.value)}>
                <option>Select Academic Unit</option>
                <option>PROGRAMME</option>
                <option>FACULTY</option>
                <option>DEPARTMENT</option>
            </select>
        </div>

        <div>
            <label> Select Program to associate with Faculty:</label>
            <select value={selectedProgramCode} onChange={e => setSelectedProgramCode(e.target.value)}>
                <option>Select Program</option>
                {
                    programList.map((program) => (
                        <option key={program.id} value={program.code}>{program.name}</option>
                    ))
                }
            </select>
        </div>
        <div>
            <Buttons label='Submit Faculty' clickMe={saveFaculty} />
        </div>
    </div>
    )
    }
    </>
  )
}

export default AcademicUnit