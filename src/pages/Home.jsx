import React from 'react';
import LatestProducts from '../components/LatestProducts';

const latestProductsPromise = fetch('http://localhost:3000/recent-products')
.then(res => res.json())

const Home = () => {
    return (
        <div>
            Home

            <LatestProducts latestProductsPromise={latestProductsPromise}></LatestProducts>
        </div>
    );
};

export default Home;