import React from 'react'
import { Navigate } from 'react-router-dom'

const ProctedRoute = ({children}) => {

    const isLoggedIn = document.cookie.includes("curruser");

    if(!isLoggedIn){
        alert('Login Your Account')
        return <Navigate to="/login" />;
    }

    return(
        <>
            {children}
        </>
    )
}

export default ProctedRoute