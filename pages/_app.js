import '../styles/globals.css'; // Import global styles
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { getToken } from '@/utils/auth'; // Utility to check if the user is authenticated

function MyApp({ Component, pageProps }) {
    const router = useRouter();

    // Check authentication on route change (optional)
    useEffect(() => {
        const token = getToken();
        if (!token && router.pathname !== '/' && router.pathname !== '/callback') {
            router.push('/'); // Redirect to login if not authenticated
        }
    }, [router.pathname]);

    return <Component {...pageProps} />;
}

export default MyApp;
