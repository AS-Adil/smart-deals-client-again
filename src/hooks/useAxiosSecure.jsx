import axios from "axios";
import useAuth from "./useAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router";
// import useAuth from "./useAuth"

const instance = axios.create({
  baseURL: "http://localhost:3000/",
});

const useAxiosSecure = () => {
  const { user, logOut } = useAuth();

  const navigate = useNavigate()

  useEffect(() => {
    // request interceptors
    // set token for all headers for api call using axiosSecure hook
    const requestInterceptor = instance.interceptors.request.use((config) => {
      if (user?.accessToken) {

        config.headers.authorization = `Bearer ${user.accessToken}`;
        
      }

      //    config.headers.authorization = `Bearer ${user.accessToken}`;
      // config.headers.authorization=`Bearer ${user?.accessToken}`

      return config;
    });

     // response interceptors 
   const responseInterceptor =  instance.interceptors.response.use(res =>{

      return res
    }, err=>{
      const status = err.status;

      if(status ===401 || status === 403){
        console.log('Logged out the user for bad request');
        logOut()
        .then(()=>{
            // alert('chi chi')
          navigate('register')
        })
      }

    })

    return () => {
      instance.interceptors.request.eject(requestInterceptor);
      instance.interceptors.response.eject(responseInterceptor)
    };
  }, [user,logOut, navigate]);




  return instance;
};

export default useAxiosSecure;
