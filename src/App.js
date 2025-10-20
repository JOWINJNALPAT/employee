import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AppNavbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import EmployeeForm from './components/EmployeeForm';

function App() {
	return (
		<div>
			<AppNavbar />
			<div className="container mt-4">
				<Routes>
					<Route path="/" element={<Dashboard />} />
					<Route path="/employee-form" element={<EmployeeForm />} />
				</Routes>
			</div>
		</div>
	);
}

export default App;