const AppsPromise = fetch('/data.json').then(res => res.json());

import { use, useContext, useState } from 'react';
import { useParams } from 'react-router';
import { InstallAppsContex } from '../Contex/InstalledAppsProvider';

const AppsDetails = () => {
    const apps = use(AppsPromise)
    const { id } = useParams();


    const expectedApps = apps.find((app) => (app.id) == id)
    const { image, companyName } = expectedApps;


    const { installedApps, setInstalledApps } = useContext(InstallAppsContex);
    
    const handleInstalledApps = () => {
        setInstalledApps([...installedApps, expectedApps])
    }

    console.log(installedApps , 'installapps')
    return (
        <div className='w-11/12 mx-auto items-center mt-10'>
            <div >
                <img className='h-52 w-52' src={image} alt="" />
            </div>
            <div>
                <h2>{companyName}</h2>
                <button onClick={handleInstalledApps} className='btn'>Install Now</button>
            </div>
        </div>
    );
};

export default AppsDetails;