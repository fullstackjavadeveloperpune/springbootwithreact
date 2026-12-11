import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export const ShowEmployee = () => {

    const [employees, setEmployees] = useState([])

    useEffect(()=>{

        loadEmployees()
    }, [])

    const loadEmployees = async()=>{

        const result = await axios.get("http://localhost:8080/employees/findall")

        setEmployees(result.data)

        console.log(result.data)
    }
  return (
    <div>

        <Link to={`add-employee`} className='btn btn-info'>Add Employee</Link>
        <table className='table table-shadow'>

            <thead>
                <th>ID</th>

                <th>Name</th>

                <th>Salary</th>
            </thead>

            <tbody>
                {
                    employees.map((employee)=>(
                        <tr>
                            <td>{employee.empId}</td>
                             <td>{employee.empName}</td>
                              <td>{employee.empSalary}</td>
                        </tr>
                    ))
                }
            </tbody>

        </table>
    </div>

    
  )
}
