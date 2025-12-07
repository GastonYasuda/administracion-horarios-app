import React, { createContext } from 'react'

export const AdministrationAppContext = createContext()


const AplicationContext = ({ children }) => {

    const prueba = () => {
        console.log('estamos probando, y esta todo ok');
    }

    return (
        <AdministrationAppContext.Provider value={{ prueba }}>
            {children}
        </AdministrationAppContext.Provider>
    )
}

export default AplicationContext
