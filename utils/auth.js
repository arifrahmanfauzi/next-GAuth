// Store token in localStorage
export const setToken = (token) => {
    localStorage.setItem('oauth_token', token);
};

// Retrieve token from localStorage
export const getToken = () => {
    return localStorage.getItem('oauth_token');
};

// Example: Validate token with backend (optional)
export const validateToken = async (token) => {
    try {
        const response = await axios.get(
            process.env.NEXT_PUBLIC_BACKEND_URL + '/auth/validate',
            { headers: { Authorization: `Bearer ${token}` } }
        );
        return response.data.valid;
    } catch (error) {
        console.error('Token validation failed:', error);
        return false;
    }
};
