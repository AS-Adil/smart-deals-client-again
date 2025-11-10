import axios from "axios";
import React from "react";
import Swal from "sweetalert2";
import useAuth from "../hooks/useAuth";
import useAxios from "../hooks/useAxios";
import useAxiosSecure from "../hooks/useAxiosSecure";

const CreateAproduct = () => {
  const { user } = useAuth();
  const axiosInstance = useAxios()
  const axiosSecure = useAxiosSecure()

  const hanldeCreateProudcut = (e) => {
    e.preventDefault();

    const title = e.target.title.value;
    const image = e.target.image.value;
    const price_min = e.target.price_min.value;
    const price_max = e.target.price_max.value;

    const newProduct = { title, image, price_min, price_max };
    newProduct.seller_name = user.displayName;
    newProduct.seller_image = user.photoURL;

    console.log(newProduct);



    axiosSecure.post("http://localhost:3000/products", newProduct)
       .then((data) => {
      console.log(data);

      if (data.data.insertedId) {
        Swal.fire({
          title: "With Axios Secure!",
          text: "Your Product Has been added Successfully",
          icon: "success",
        });
      }
    });


/* posting with Normal axios

    axios.post("http://localhost:3000/products", newProduct)
       .then((data) => {
      console.log(data);

      if (data.data.insertedId) {
        Swal.fire({
          title: "Deleted!",
          text: "Your Product Has been added Successfully",
          icon: "success",
        });
      }
    });

  */






  };

  

  return (
    <div className="card bg-base-100 mx-auto mt-22 w-full max-w-sm shrink-0 shadow-2xl">
      <h1 className="text-center text-3xl font-semibold">Create Now ! </h1>

      <div className="card-body">
        <form onSubmit={hanldeCreateProudcut} action="">
          <fieldset className="fieldset">
            <label className="label">title</label>
            <input
              type="text"
              className="input"
              name="title"
              placeholder="Title"
            />
            <label className="label">Image URL</label>{" "}
            <input
              type="text"
              className="input"
              name="image"
              placeholder="Image URL"
            />
            <label className="label">Price-Min</label>{" "}
            <input
              type="text"
              className="input"
              name="price_min"
              placeholder="Price-Min"
            />
            <label className="label">Price-Max</label>{" "}
            <input
              type="text"
              className="input"
              name="price_max"
              placeholder="Price-Max"
            />
            <button className="btn btn-neutral mt-4">Create Now !</button>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default CreateAproduct;
