import { useContext } from "react";
import { InstallAppsContex } from "../Contex/InstalledAppsProvider";

const InstalledApps = () => {
    const { installedApps, setInstalledApps } = useContext(InstallAppsContex);


    return (
        <div>
            <h2>Shakib al hasan</h2>
            {
                installedApps.map((app, ind) => ( <div>
                    <div className="">
                        <img src={app.ti} alt="" />
                        <h2>{app.reviews}</h2>
                    </div>
                </div>) )
            }
        </div>
    );
};

export default InstalledApps;