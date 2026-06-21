import React, { createContext, useState } from 'react';
export const InstallAppsContex = createContext()
const InstalledAppsProvider = ({children}) => {
     const [installedApps, setInstalledApps] = useState([]);
    
    const data ={
       installedApps,
       setInstalledApps
    }
    return (
        <InstallAppsContex.Provider value={data}>
            {children}
        </InstallAppsContex.Provider>
    );
};

export default InstalledAppsProvider;