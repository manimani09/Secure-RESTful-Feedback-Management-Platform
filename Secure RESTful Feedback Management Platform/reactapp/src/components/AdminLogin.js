// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { loginAdmin } from '../utils/auth';

// export default function AdminLogin() {
// const [password, setPassword] = useState('');
// const [error, setError] = useState('');
// const navigate = useNavigate();

// const onSubmit = (e) => {
// e.preventDefault();
// setError('');
// const ok = loginAdmin(password);
// if (ok) {
// navigate('/admin', { replace: true });
// } else {
// setError('Invalid admin password');
// }
// };

// return (
// <div className="container mt-4">
// <h2>Admin Login</h2>
// <form onSubmit={onSubmit} className="card p-4"
// style={{backgroundColor:' rgba(15, 23, 42, 1.0)'}}>
// <label className="form-label">Password</label>
// <input
// type="password"
// className="form-control"
// placeholder="Enter admin password"
// value={password}
// onChange={(e) => setPassword(e.target.value)}
// />
//     <button type="submit" className="btn btn-primary mt-3">Login</button>
//     {error && <div className="alert alert-danger mt-3">{error}</div>}
//     </form>
//     </div>
//     );
//     }

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin } from '../utils/auth';

export default function AdminLogin() {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const navigate = useNavigate();

const onSubmit = (e) => {
e.preventDefault();
setError('');

const ok = loginAdmin(email, password); // now checking both
if (ok) {
navigate('/admin', { replace: true });
} else {
setError('Invalid admin email or password');
}
};

return (
<div className="container mt-4">
<h2>Admin Login</h2>
<form onSubmit={onSubmit} className="card p-4"
style={{ backgroundColor: 'rgba(15, 23, 42, 1.0)' }}>

<label className="form-label">Email</label>
<input
type="email"
className="form-control"
placeholder="Enter admin email"
value={email}
onChange={(e) => setEmail(e.target.value)}
/>

    <label className="form-label mt-3">Password</label>
    <input
    type="password"
    className="form-control"
    placeholder="Enter admin password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    />

        <button type="submit" className="btn btn-primary mt-3">Login</button>
        {error && <div className="alert alert-danger mt-3">{error}</div>}
        </form>
        </div>
        );
        }