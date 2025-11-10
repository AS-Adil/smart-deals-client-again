import React from 'react';
import useAuth from '../hooks/useAuth';

const AllProducts = () => {

    const {user} = useAuth()
    // console.log(user.stsTokenManager.accessToken);
    console.log(user?.accessToken);

    return (
        <div>
            All Products
        </div>
    );
};

export default AllProducts;