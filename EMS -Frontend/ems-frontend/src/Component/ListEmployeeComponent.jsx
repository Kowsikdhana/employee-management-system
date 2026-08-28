import React, { useEffect, useState } from 'react';                               // npm install react-router-dom --save
import { deleteEmpoyee, listEmployees } from '../Services/EmployeeService';
import {useNavigate} from 'react-router-dom';

const ListEmployeeComponent = () => {

    const [employees, setEmployees] = useState([]);

    const navigater =useNavigate();  

    useEffect(() => {
        getAllEmployee();
    }, []);

    function getAllEmployee(){
        listEmployees()
            .then((Response) => {
                console.log(Response.data);
                setEmployees(Response.data);
            })
            .catch((error) => {
                console.error(error);
            })
    }

    function addNewEmployee(){
        navigater('/add-employee');
    }

    function updateEmployee(id){
        navigater(`/update-employee/${id}`);
    }

    function removeEmployee(id){
        console.log(id);
        deleteEmpoyee(id).then((Response)=>{
           getAllEmployee();
        }).catch(errors =>{
            console.error(errors);
        })
    }

   

    return (
        <>
            <div className="container">
                <h1>List Of Employees</h1>
                <button className='btn btn-primary mb-2' onClick={addNewEmployee}>Add Employee </button>
                <table className="table table-striped table-bordered">
                    <thead>
                        <tr>
                            <th>Employee Id</th>
                            <th>Employee first name</th>
                            <th>Employee last name</th>
                            <th>Employee Email</th>
                            <th>Action</th>
                            
                        </tr>
                    </thead>

                    <tbody>
                        {employees.map((employee) => (
                            <tr key={employee.id}>
                                <td>{employee.id}</td>
                                <td>{employee.firstName}</td>
                                <td>{employee.lastName}</td>
                                <td>{employee.email}</td>
                                <td>
                                    <button className='btn btn-info' onClick={()=>updateEmployee(employee.id)}>Update</button>

                                    <button className='btn btn-danger' onClick={()=>removeEmployee(employee.id)}
                                        style={{marginLeft: '10px'}}>
                                        Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default ListEmployeeComponent;