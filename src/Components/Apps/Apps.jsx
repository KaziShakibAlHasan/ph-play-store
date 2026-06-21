
import { use } from "react";
import AppCard from "../UI/AppCard";
const AppsPromise = fetch('/data.json').then(res => res.json());


const Apps = () => {
const apps = use(AppsPromise)
   
    return (
        <div className="w-11/12 mx-auto my-20">
            <h2 className="font-bold text-5xl text-center">All Aplications</h2>
            <div className='grid grid-cols-3 gap-5 mt-10 '>
                {
                    apps.map((app, index) => <AppCard app={app} key={index}></AppCard>)
                }
            </div>
        </div>
    );
};

export default Apps;