
import NavImg from '../../assets/logo.png'
import { FaGithub } from 'react-icons/fa';
import MyNavLink from './MyNavLink';
const NavBar = () => {
    return (
        <div className='bg-base-200 shadow'>

        <nav className=' w-11/12 mx-auto flex justify-between gap-4 items-center   py-2.5'>
            <img className='w-12' src={NavImg} alt="" />
            <ul className='flex justify-between gap-2 items-center'>
                <li><MyNavLink to={'/'}>Home</MyNavLink></li>
                <li><MyNavLink to={'/apps'}>Apps</MyNavLink></li>
                <li><MyNavLink to={"/installedApps"}>Installation</MyNavLink></li>
                
            </ul>
            <button className='btn btn-primary'><FaGithub />Contribute</button>
        </nav>
        </div>
    );
};

export default NavBar;