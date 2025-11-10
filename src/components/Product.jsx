import React from 'react';
import { Link } from 'react-router';

const Product = ({product}) => {
    // console.log(product);
    
    const {_id,  title, price_min, price_max, email, category, status, location , condition, usage, description, image} =  product ;

    return (
        <div className="card bg-base-100 shadow-sm px-2">
            <figure className="w-full h-[200px] border px-4 pt-4">
                {/* <img
                    src={''}
                    alt="Shoes"
                    className="rounded-xl w-5" /> */}
            </figure>
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                <p>Price: ${price_min} - {price_max}</p>
                <div className="card-actions">
                    <Link to={`/productDetails/${_id}`} className="btn btn-primary w-full">View Details</Link>
                </div>
            </div>
        </div>
    );
};


export default Product;