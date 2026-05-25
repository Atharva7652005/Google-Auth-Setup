import React, { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
function RefreshHandler({setIsAuthenticated}) {
    const navigate = useNavigate()
    const location = useLocation()

    useEffect(() => {
        const data = localStorage.getItem('user');
        const token = data ? JSON.parse(data).token : null;
        if (token) {
            setIsAuthenticated(true);
            if (location.pathname === '/login') {
                navigate('/dashboard', {replace: false});
            }
        } else {
            setIsAuthenticated(false);
            if (location.pathname !== '/login') {
                navigate('/login');
            }
        }
    }, [location, navigate, setIsAuthenticated])
        
    return (
        <div></div>
    )
}

export default RefreshHandler