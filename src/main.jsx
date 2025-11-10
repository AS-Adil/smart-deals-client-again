import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainRoutes from './Routes/MainRoutes.jsx';
import Home from './pages/Home.jsx';
import AllProducts from './pages/AllProducts.jsx';
import AuthProvider from './context/AuthProvider.jsx';
import Register from './pages/Register.jsx';
import PrivateRoute from './context/PrivateRoute.jsx';
import MyProducts from './pages/MyProducts.jsx';
import MyBids from './pages/MyBids.jsx';
import ProductDetails from './components/ProductDetails.jsx';
import CreateAproduct from './components/CreateAproduct.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component:MainRoutes,
    children:[
      {
        path:'/',
        Component:Home
      },
      {
        path:'AllProducts',
        Component:AllProducts
      },
      {
        path:'/register',
        Component:Register
      },
      {
        path:'/myProducts',
        element:<PrivateRoute><MyProducts></MyProducts></PrivateRoute>
      },
      {
        path:'/myBids',
        element:<PrivateRoute><MyBids></MyBids></PrivateRoute>
      },
      {
        path:'productDetails/:id',
        loader:({params})=>fetch(`http://localhost:3000/products/${params.id}`),
        Component:ProductDetails
      },{
        path:'/createAproduct',
        element:<PrivateRoute><CreateAproduct></CreateAproduct></PrivateRoute>
      }
    ]
  },

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
    <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>,
)
