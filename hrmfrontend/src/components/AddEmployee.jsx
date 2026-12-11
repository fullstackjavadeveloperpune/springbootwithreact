import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

export const AddEmployee = () => {

    let navigate = useNavigate()

    const [employee, setEmployee] = useState({
        empName:"",
        empSalary:""
    })

    const {empName, empSalary} = employee;

    const onInputChange = (e)=>{
        setEmployee({...employee, [e.target.name]: e.target.value})
    }

    const onSubmit = async(e)=>{

        e.preventDefault();

        await axios.post("http://localhost:8080/employees/save", employee);

        navigate(`/`)

    }
  return (
    <div>

        <form onSubmit={(e)=> onSubmit(e)}>

            <div>
                Employee Name<input type='text' name='empName' value={empName} onChange={(e)=> onInputChange(e)} />
            </div>

             <div>
                Employee Salary<input type='number' name='empSalary' value={empSalary} onChange={(e)=> onInputChange(e)} />
            </div>

            <button type='submit' className='btn btn-success'>Add Employee</button>

        </form>

    </div>
  )
}
