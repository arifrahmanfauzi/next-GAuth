import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS

const Dashboard = () => {
    const [token, setToken] = useState(null);

    useEffect(() => {
        const storedToken = localStorage.getItem('oauth_token');
        setToken(storedToken);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('oauth_token');
        window.location.href = '/';
    };

    if (!token) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5">
            <div className="card shadow-sm">
                <div className="card-header bg-primary text-white">
                    <h1 className="h4 mb-0">Dashboard</h1>
                </div>
                <div className="card-body">
                    <p className="lead">Welcome! You are authenticated.</p>
                    <button
                        onClick={handleLogout}
                        className="btn btn-danger btn-sm"
                    >
                        Logout
                    </button>
                    <div className="mt-4">
                        <h2 className="h5">Token:</h2>
                        <pre className="p-3 bg-light rounded">{token}</pre>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
