import React from 'react';
import { useEmployeeContext } from '../context/EmployeeContext';
import DataTable from 'react-data-table-component';
import { Link } from 'react-router-dom';  // <--- On importe Link

export default function EmployeeList() {
    const { employees } = useEmployeeContext(); // Utilisation du contexte

    const columns = [
        { name: 'First Name', selector: (row) => row.firstName },
        { name: 'Last Name', selector: (row) => row.lastName },
        { name: 'Start Date', selector: (row) => row.startDate },
        { name: 'Department', selector: (row) => row.department },
        { name: 'Date of Birth', selector: (row) => row.dateOfBirth },
        { name: 'Street', selector: (row) => row.street },
        { name: 'City', selector: (row) => row.city },
        { name: 'State', selector: (row) => row.state },
        { name: 'Zip Code', selector: (row) => row.zipCode },
    ];

    return (
        <div className="employee-list">
            <h1>Current Employees</h1>


            {/* Lien retour à la Home page ("/") */}
            <Link to="/" style={{ marginBottom: '20px', display: 'inline-block' }}>
                Home
            </Link>

            <DataTable columns={columns} data={employees} pagination />
        </div>
    );
}
