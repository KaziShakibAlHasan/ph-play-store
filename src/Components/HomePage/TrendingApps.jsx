import { use } from "react";
import AppCard from "../UI/AppCard";
import { Link } from "react-router";

const AppsPromise = fetch('/data.json').then(res => res.json());

const TrendingApps = () => {
    const apps = use(AppsPromise)
    console.log(apps)


    return (
        <div className="w-11/12 mx-auto">
            <div className="mt text-center">

                <h2 className="font-bold text-4xl"> Tranding Apps</h2>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Possimus reiciendis eos laborum tempore quis hic quod cupiditate, consequuntur</p>
            </div>
            <div className='grid grid-cols-3 gap-5 mt-10 '>
                {
                    apps.slice(0, 9).map((app, index) => <AppCard app={app} key={index}></AppCard>)
                }
            </div>
            <div className="text-center mt-4">

                <Link to={'/apps'}>
                    <button className="btn btn-primary">View All</button>
                </Link>
            </div>
        </div>
    );
};

export default TrendingApps;