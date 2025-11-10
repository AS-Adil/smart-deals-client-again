import React, { useContext } from 'react';
import { Link, Links, NavLink } from 'react-router';
import AuthContext from '../context/AuthContext';

const Navbar = () => {

  const {user, logOut} = useContext(AuthContext)
  // console.log(user);

  const handleLogout = ()=>{
    logOut()
    .then(result=>{
      console.log(result);
    })
    .catch(error =>{
      console.log(error.message)
    })
  }

    const tabs = <>
           <NavLink className='same text-lg' to={'/'}>Home</NavLink>
       <NavLink className='same text-lg' to={'/AllProducts'}>All Products</NavLink> 

  {
    user && <> 
        <NavLink className='same text-lg' to={'/myProducts'}>My Products</NavLink> 
       <NavLink className='same text-lg' to={'/myBids'}>My Bids</NavLink>
       <NavLink className='same text-lg' to={'/createAproduct'}>CreateAproduct</NavLink>

    </>
  }

    </>

    return (
<div className="navbar bg-base-100 shadow-sm pl-0 sm:px-4 lg:px-16">



  <div className="navbar-start ">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 space-y-2 shadow">
    
             {tabs}
    
      </ul>
    </div>
    <Link to={"/"} className=" py-2 whitespace-nowrap  font-bold rounded-full text-[#632EE3] cursor-pointer  text-2xl  flex gap-1 items-center">
    Again S_M</Link>
  </div>





          <div className=" navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal space-x-5">

              {tabs}



    </ul>
  </div>


  


  <div className="navbar-end space-x-2.5">

      
            {
                user ? <button onClick={handleLogout} >LogOut</button>
                :
                <Link className='btn-primary px-2.5 py-1.5 rounded-md' to={'/register'} >Register</Link>
            }

  
    
  </div>

</div>


    );
};

export default Navbar;