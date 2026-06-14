import './AuthProvider.css'
import React, { createContext } from 'react';

export const AuthContext = createContext(null);

function AuthContextProvider() {
// hier komt straks de state waarin we de context-data plaatsen

    return (
        <AuthContext.Provider value={}>
            // hier komt het component waar we onze eigen provider omheen wikkelen
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContextProvider;