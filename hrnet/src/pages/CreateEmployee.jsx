import React, { useState } from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';
import CustomDatePicker from '../components/DatePicker';
import { Link } from 'react-router-dom'; // <--- On importe Link
import Dropdown from '../components/Dropdown';
import { statesList, departmentsList } from '../utils/statesAndDepartments';
import Modal from '../components/Modal';


const initialEmployeeState = {
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    startDate: '',
    street: '',
    city: '',
    state: 'AL',
    zipCode: '',
    department: 'Sales',
};

function CreateEmployee() {
    const [employee, setEmployee] = useState(initialEmployeeState);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { addEmployee } = useEmployeeContext();

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setEmployee((prev) => ({ ...prev, [id]: value }));
    };

    const saveEmployee = () => {
        addEmployee(employee);
        setIsModalOpen(true);
        setEmployee(initialEmployeeState);
    };

    return (
        <div className="create-employee">
            <h1>Create Employee</h1>

            {/* Lien vers la page /employees */}
            <Link to="/employees" style={{ marginBottom: '20px', display: 'inline-block' }}>
                View Current Employees
            </Link>

            <form className="employee-form">
                <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input id="firstName" value={employee.firstName} onChange={handleInputChange} />

                    <label htmlFor="lastName">Last Name</label>
                    <input id="lastName" value={employee.lastName} onChange={handleInputChange} />
                </div>

                <div className="form-group">
                    <label>Date of Birth</label>
                    <CustomDatePicker
                        id="dateOfBirth"
                        value={employee.dateOfBirth}
                        onChange={(value) => setEmployee({ ...employee, dateOfBirth: value })}
                    />

                    <label>Start Date</label>
                    <CustomDatePicker
                        id="startDate"
                        value={employee.startDate}
                        onChange={(value) => setEmployee({ ...employee, startDate: value })}
                    />
                </div>

                <fieldset className="form-section">
                    <legend>Address</legend>
                    <div className="form-group">
                        <label>Street</label>
                        <input id="street" value={employee.street} onChange={handleInputChange} />

                        <label>City</label>
                        <input id="city" value={employee.city} onChange={handleInputChange} />
                    </div>

                    <div className="form-group">
                        <label>State</label>
                        <Dropdown
                            id="state"
                            value={employee.state}
                            onChange={(e) => setEmployee({ ...employee, state: e.target.value })}
                            options={statesList.map((state) => ({ value: state.abbreviation, label: state.name }))}
                        />

                        <label>Zip Code</label>
                        <input id="zipCode" value={employee.zipCode} onChange={handleInputChange} />
                    </div>
                </fieldset>

                <div className="form-group">
                    <label>Department</label>
                    <Dropdown
                        id="department"
                        value={employee.department}
                        onChange={(e) => setEmployee({ ...employee, department: e.target.value })}
                        options={departmentsList.map((dept) => ({ value: dept, label: dept }))}
                    />
                </div>

                <button type="button" onClick={saveEmployee}>
                    Save Employee
                </button>
            </form>

            {/* Modale de confirmation */}
            {isModalOpen && (
                <Modal
                    id="creationModal"
                    isOpen={isModalOpen}
                    borderColor
                    onClose={() => setIsModalOpen(false)}
                    content={
                        <div>
                            <h2>Employee Created AA!</h2>
                            <p>Your employee has been successfully saved.</p>
                        </div>
                    }
                />
            )}

        </div>
    );
}

export default CreateEmployee;
