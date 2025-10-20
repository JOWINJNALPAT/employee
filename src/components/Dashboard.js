import React, { useEffect, useState } from 'react';

export default function Dashboard() {
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const abortController = new AbortController();
		fetch('https://jsonplaceholder.typicode.com/users', { signal: abortController.signal })
			.then((res) => {
				if (!res.ok) throw new Error('Network response was not ok');
				return res.json();
			})
			.then((data) => setUsers(data))
			.catch((err) => {
				if (err.name !== 'AbortError') setError(err.message || 'Error fetching users');
			})
			.finally(() => setLoading(false));

		return () => abortController.abort();
	}, []);

	return (
		<div>
			<h2>Employee Dashboard</h2>
			{loading && <div className="alert alert-info">Loading...</div>}
			{error && <div className="alert alert-danger">{error}</div>}

			{!loading && !error && (
				<div className="table-responsive">
					<table className="table table-striped">
						<thead>
							<tr>
								<th>ID</th>
								<th>Name</th>
								<th>Email</th>
							</tr>
						</thead>
						<tbody>
							{users.map((u) => (
								<tr key={u.id}>
									<td>{u.id}</td>
									<td>{u.name}</td>
									<td>{u.email}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}
		</div>
	);
}