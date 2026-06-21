import { NavLink } from 'react-router';

const MyNavLink = ({to, children , className}) => {
    return (
     
            <NavLink
            to={to} 
            className={({isActive})=> ` font-semibold pb-1 ${className} ${isActive ? 'text-purple-700  border-b-purple-700 border-b' : ''}`  }  >{children}</NavLink>
        
    );
};

export default MyNavLink;