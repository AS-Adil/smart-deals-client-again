import React, { useContext } from 'react';
import AuthContext from './AuthContext';
import Register from '../pages/Register';

const PrivateRoute = ({children}) => {
    const {user,loading} =useContext(AuthContext)

    if(!user){
        return <Register></Register>
    }else if(loading){
        return <h1 className='text-center text-3xl font-semibold'>Loading...</h1>
    }else{
        return children
    }

 ;
};

export default PrivateRoute;