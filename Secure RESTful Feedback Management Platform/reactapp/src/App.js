import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import FeedbackForm from './components/FeedbackForm';
import UserFeedbackList from './components/UserFeedbackList';
import AdminFeedbackList from './components/AdminFeedbackList';
import AdminDashboard from './components/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLogin from './components/AdminLogin';
import Navbar from './components/Navbar';
import './App.css';

function Home() {
return (
<div className="form-container">
<div className="welcome-card">
<div className="welcome-header">
<div className="welcome-icon"></div>
<h1 className="welcome-title">Welcome to Feedback Management System</h1>
</div>

<div className="welcome-content">
<div className="feature-item">
<span className="feature-icon">�</span>
<p>Submit your feedback, track your submissions, and help us improve our services.</p>
</div>

<div className="feature-item">
<span className="feature-icon">⚡</span>
<p>Administrators can manage and analyze all feedback through the admin panel.</p>
</div>
</div>
</div>
</div>
);
}

function App() {
return (
<Router>
<div className="App">
<Navbar />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/submit" element={<FeedbackForm />} />
<Route path="/user-feedback" element={<UserFeedbackList />} />
<Route path="/admin/login" element={<AdminLogin />} />
<Route path="/admin" element={<ProtectedRoute><AdminFeedbackList /></ProtectedRoute>} />
<Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
</Routes>
</div>
</Router>
);
}

export default App;
