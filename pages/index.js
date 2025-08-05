import React from 'react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { setToken } from '@/utils/auth'; // Utility to store the token
import styles from '../styles/Home.module.css';
import {jwtDecode} from 'jwt-decode';

const Home = () => {
    const handleSuccess = (credentialResponse) => {
        const { credential } = credentialResponse; // This is the JWT token
        if (credential) {
            const decodedToken = jwtDecode(credential); // Decode the token
            console.log('User Info:', decodedToken); // Debugging
            setToken(credential);
            window.location.href = '/dashboard';
        }
    };

    const handleError = () => {
        console.error('Login failed');
    };

    return (
        <div className={styles.container}>
            <h1>Login with Google</h1>

            <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
                <GoogleLogin
                    onSuccess={handleSuccess}
                    onError={handleError}
                />
            </GoogleOAuthProvider>
        </div>
    );
};

export default Home;
