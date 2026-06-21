import { FaDownload, FaStar } from "react-icons/fa";
import { Link } from "react-router";


const AppCard = ({ app }) => {
    const {id, title, ratingAvg, downloads, image } = app;
    return (
        <div>
            <Link to={`/apps/${id}`} className="card bg-base-100 w-96 shadow-sm p-4">
                <figure>
                    <img
                        src={image}/>
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{title}</h2>
                </div>
                <div className="flex justify-between">
                     <span className="bg-green-100 text-green-500 flex items-center gap-1 py-1 px-3 font-semibold rounded-md"><FaDownload/> {downloads}</span>
                    <span className="bg-yellow-100 text-yellow-500 flex items-center gap-1 py-1 px-3 font-semibold rounded-md"><FaStar/>{ratingAvg}</span> 
                </div>
            </Link>
        </div>
    );
};

export default AppCard;