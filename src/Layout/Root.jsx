import { Outlet } from "react-router";
import NavBar from "../Components/NavBar/NavBar";


const Root = () => {
    return (
        <div>
            <NavBar/>
            
            <Outlet/>
           <footer/>
        </div>
    );
};

export default Root;