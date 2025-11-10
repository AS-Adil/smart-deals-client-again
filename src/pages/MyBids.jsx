import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";
import Swal from "sweetalert2";
import useAxiosSecure from "../hooks/useAxiosSecure";

const MyBids = () => {
  const { user } = useContext(AuthContext);

  const [bids, setBids] = useState(null);

   const axiosSecure = useAxiosSecure()

  // console.log(user?.photoURL);
  // console.log(user.accessToken);





  useEffect(()=>{
    // axiosSecure.get(`/bids?email=abdussamadadil9@gmail.com`)
    axiosSecure.get(`/bids?email=${user?.email}`)
    .then(data=>{
      console.log('My ------Bids--With Axios-------',data.data);

      setBids(data.data)
    })

  },[user,axiosSecure])


  // old way  2\
  // useEffect(() => {
  //   if (user?.email) {
     
  //       //  fetch(`http://localhost:3000/bids?email=abdussamadadil9@gmail.com`,{

  //     fetch(`http://localhost:3000/bids?email=${user?.email}`, {
  //       headers: {
  //         authorization: `Bearer ${localStorage.getItem('token')}`,
  //         // authorization: `Bearer ${('--------SomeThing-------------')}`,
  //       },
  //     })
  //       .then((res) => {
  //         if (!res.ok) {
  //           return res.json().then((err) => {
  //             throw new Error(`Server error ${res.status}: ${err.message}`);
  //           });
  //         }
  //         return res.json();
  //       })
  //       .then((data) => {
  //         console.log("data conslole my bid", data);
  //         setBids(data);
  //       });
  //   }
  // }, [user]);




  //  old way 1
  // useEffect(() => {
  //   if (user?.email) {
  //     //  fetch(`http://localhost:3000/bids?email=abdussamadadil9@gmail.com`,{
  //     fetch(`http://localhost:3000/bids?email=${user?.email}`, {
  //       headers: {
  //         authorization: `Bearer ${user.accessToken}`,
  //       },
  //     })
  //       .then((res) => {
  //         if (!res.ok) {
  //           return res.json().then((err) => {
  //             throw new Error(`Server error ${res.status}: ${err.message}`);
  //           });
  //         }
  //         return res.json();
  //       })
  //       .then((data) => {
  //         console.log("data conslole my bid", data);
  //         setBids(data);
  //       });
  //   }
  // }, [user]);






  const handleDeleteBid = (id) => {
    console.log(id);

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bids/${id}`, {
          method: "delete",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("after deleting", data);

            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success",
              });
              const remaningBids = bids.filter((bid) => bid._id !== id);
              setBids(remaningBids);
            }
          });

        // Swal.fire({
        //   title: "Deleted!",
        //   text: "Your file has been deleted.",
        //   icon: "success",
        // });
      }
    });
  };

  return (
    <div>
      <h3>My Bids: {bids?.length}</h3>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Seller</th>
              <th>Bid Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bids?.map((bid, index) => (
              <tr key={bid._id}>
                <td>{index + 1}</td>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={`${user?.photoURL}`}
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">Yancy Tear</div>
                      <div className="text-sm opacity-50">Brazil</div>
                    </div>
                  </div>
                </td>
                <td>
                  Wyman-Ledner
                  <br />
                  <span className="text-lg badge badge-ghost badge-sm">
                    {user?.displayName}
                  </span>
                </td>
                <td>{bid?.bid_price}</td>
                <td>
                  {bid?.status === "pending" ? (
                    <div className="badge badge-warning">{bid?.status}</div>
                  ) : (
                    <div className="badge badge-success">{bid?.status}</div>
                  )}
                </td>
                <th>
                  <button
                    onClick={() => handleDeleteBid(bid?._id)}
                    className="btn btn-outline btn-xs"
                  >
                    Remove Bid
                  </button>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyBids;
