import React, { useContext, useEffect, useRef, useState } from "react";
import { useLoaderData } from "react-router";
import AuthContext from "../context/AuthContext";
import Swal from "sweetalert2";
import axios from "axios";

const ProductDetails = () => {
  const { user } = useContext(AuthContext);
  const { _id: productId, title } = useLoaderData(); //But instead of storing it in a variable called _id, you're renaming it to productId.
  /**
     * Is the same as:
     * const product = useLoaderData();
       const productId = product._id;

     */

  const [bids, setBids] = useState([]);

  const bidModalRef = useRef(null);

  const handleBidModal = () => {
    bidModalRef.current.showModal();
  };

  const handleBidSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const bid = e.target.bid.value;

    console.log(name, email, bid);

    const newBid = {
      product: productId,
      buyer_name: name,
      buyer_email: email,
      buyer_image: user?.photoURL,
      bid_price: bid,
      status: "pending",
    };





    fetch("http://localhost:3000/bids", {
      method: "post",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          bidModalRef.current.close();

          Swal.fire({
            position: "center-center",
            icon: "success",
            title: "Your bid has been placed.",
            showConfirmButton: false,
            timer: 1500,
          });

          newBid._id = data.insertedId;
          const newBids = [...bids, newBid];
          newBids.sort((a, b) => a.bid_price - b.bid_price);
          setBids(newBids);
        }
      });
  };

  useEffect(() => {
       axios.get(`http://localhost:3000/products/bids/${productId}`)
      .then((data) => {
        console.log('with axios-----------',data.data);
        setBids(data.data);
      });
  }, [productId, user]);

  console.log("with axios------- ", bids);

  /*
  //  old way.........
  useEffect(() => {
    fetch(`http://localhost:3000/products/bids/${productId}`, {
      headers: {
        authorization: `Bearer ${user?.accessToken}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("from data", data);
        setBids(data);
      });
  }, [productId, user]);

  console.log("from bids ", bids);
  */

  return (
    <div>
      {/* product Info  */}

      <div className="flex flex-col justify-center items-center border-2 border-pink-600 w-[300px] h-[300px] rounded-xl mx-auto my-4">
        <h1 className="text-xl text-center font-semibold">{title}</h1> <br />
        <div>
          <button
            onClick={handleBidModal}
            className="btn-primary py-2 px-4 rounded-md mt-2 "
          >
            Bid Now !{" "}
          </button>
        </div>
      </div>

      {/* Open the modal using document.getElementById('ID').showModal() method */}
      {/* <button className="btn" onClick={()=>document.getElementById('my_modal_5').showModal()}>open modal</button> */}

      <dialog ref={bidModalRef} className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Give the best offer!</h3>
          <p className="py-4">Offer something seller can not resist</p>
          <form onSubmit={handleBidSubmit}>
            <fieldset className="fieldset">
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
                className="input"
                readOnly
                defaultValue={user?.displayName}
              />
              {/* email */}
              <label className="label">Email</label>
              <input
                type="email"
                className="input"
                name="email"
                readOnly
                defaultValue={user?.email}
              />
              {/* bid amount */}
              <label className="label">Bid</label>
              <input
                type="text"
                name="bid"
                className="input"
                placeholder="Your Bid"
              />
              <button className="btn btn-neutral mt-4">Please your bid</button>
            </fieldset>
          </form>

          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button className="btn">Cancel</button>
            </form>
          </div>
        </div>
      </dialog>

      {/* ------------------------------------------------------ */}
      {/* bids for this product */}
      <div>
        <h3 className="text-3xl">
          Bids for this Product:{" "}
          <span className="text-primary">{bids.length}</span>
        </h3>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL No.</th>
                <th>Buyer Info</th>
                <th>Buyer Email</th>
                <th>Bid Price</th>
                <th>Actions</th>
              </tr>
            </thead>


              {/* 
            <tbody>
              {bids.map((bid, index) => (
                <tr>
                  <th>{index + 1} </th>

                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{bid.buyer_name}</div>
                        <div className="text-sm opacity-50">United States</div>
                      </div>
                    </div>
                  </td>

                  <td>{bid.buyer_email}</td>

                  <td>{bid.bid_price}</td>

                  <th>
                    <button className="btn btn-ghost btn-xs">details</button>
                  </th>
                </tr>
              ))}
            </tbody>
              */}


            <tbody>
  {Array.isArray(bids) && bids.map((bid, index) => (
    <tr key={bid._id}>
      <th>{index + 1}</th>


                          <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{bid.buyer_name}</div>
                        <div className="text-sm opacity-50">United States</div>
                      </div>
                    </div>
                  </td>


      {/* <td>{bid.buyer_name}</td> */}
      <td>{bid.buyer_email}</td>
      <td>{bid.bid_price}</td>
      <td><button className="btn btn-ghost btn-xs">details</button></td>
    </tr>
  ))}
</tbody>

    




          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
