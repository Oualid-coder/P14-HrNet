import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { EmployeeProvider } from './context/EmployeeContext.jsx'; // Supprimez useEmployeeContext
import CreateEmployee from './pages/CreateEmployee';
import EmployeeList from './pages/EmployeeList';
import './styles/main.scss';

function App() {
    return (
        <EmployeeProvider>
            <Router>
                <div className="app-container">
                    <Routes>
                        <Route path="/" element={<CreateEmployee />} />
                        <Route path="/employees" element={<EmployeeList />} />
                    </Routes>
                </div>
            </Router>
        </EmployeeProvider>
    );
}

export default App;
