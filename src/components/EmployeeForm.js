import React, { useState } from 'react';

export default function EmployeeForm() {
	const [form, setForm] = useState({ name: '', designation: '', location: '', salary: '' });
	const [submitted, setSubmitted] = useState(false);
	const [errors, setErrors] = useState({});

	function validate() {
		const e = {};
		if (!form.name.trim()) e.name = 'Name is required';
		if (!form.designation.trim()) e.designation = 'Designation is required';
		if (!form.location.trim()) e.location = 'Location is required';
		if (!form.salary.trim()) e.salary = 'Salary is required';
		else if (isNaN(Number(form.salary)) || Number(form.salary) < 0) e.salary = 'Salary must be a non-negative number';
		return e;
	}

	function handleChange(e) {
		const { name, value } = e.target;
		setForm((f) => ({ ...f, [name]: value }));
	}

	function handleSubmit(e) {
		e.preventDefault();
		const eobj = validate();
		setErrors(eobj);
		if (Object.keys(eobj).length === 0) {
			setSubmitted(true);
		}
	}

	return (
		<div>
			<h2>Employee Form</h2>
			{submitted && (
				<div className="alert alert-success">Form validated locally (no network request made).</div>
			)}

			<form onSubmit={handleSubmit} noValidate>
				<div className="mb-3">
					<label className="form-label">Name</label>
					<input name="name" value={form.name} onChange={handleChange} className={`form-control ${errors.name ? 'is-invalid' : ''}`} />
					{errors.name && <div className="invalid-feedback">{errors.name}</div>}
				</div>

				<div className="mb-3">
					<label className="form-label">Designation</label>
					<input name="designation" value={form.designation} onChange={handleChange} className={`form-control ${errors.designation ? 'is-invalid' : ''}`} />
					{errors.designation && <div className="invalid-feedback">{errors.designation}</div>}
				</div>

				<div className="mb-3">
					<label className="form-label">Location</label>
					<input name="location" value={form.location} onChange={handleChange} className={`form-control ${errors.location ? 'is-invalid' : ''}`} />
					{errors.location && <div className="invalid-feedback">{errors.location}</div>}
				</div>

				<div className="mb-3">
					<label className="form-label">Salary</label>
					<input name="salary" value={form.salary} onChange={handleChange} className={`form-control ${errors.salary ? 'is-invalid' : ''}`} />
					{errors.salary && <div className="invalid-feedback">{errors.salary}</div>}
				</div>

				<button className="btn btn-primary" type="submit">Validate</button>
			</form>
		</div>
	);
}