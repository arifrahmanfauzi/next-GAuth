import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';

const Callback = () => {
    const router = useRouter();
    const { token } = router.query;

    useEffect(() => {
        if (token) {
            // Store the token in local storage or context
            localStorage.setItem('oauth_token', token);
            console.log('Token received:', token);
            // Redirect to the home page or dashboard
            router.push('/dashboard');
        }
    }, [token]);

    return <div>Processing login...</div>;
};

export default Callback;
