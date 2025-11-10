import React, { useEffect, useState } from 'react';
import AuthContext from './AuthContext';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from "firebase/auth";
import { app } from '../firebase/firebase.init';

const AuthProvider = ({children}) => {
    const [user, setUser] =useState(null)
    const [loading, setLoading] = useState(true)

    const auth = getAuth(app)

    const googleProvider = new GoogleAuthProvider()

    const createUser = (email, password) =>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const signInUser = (email, password) =>{
        return signInWithEmailAndPassword(auth, email, password)
        
    }

    const signInWithGoogle = () =>{
        setLoading(true)
        return signInWithPopup(auth, googleProvider)
    }

    const logOut = () =>{
        setLoading(true)
        return signOut(auth)
    }

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
            setUser(currentUser)

            //    verification for JWT token 
        //     if(currentUser){

        //         const loggedUser = {email : currentUser.email}

        //         fetch('http://localhost:3000/getToken',{
        //             method:'post',
        //             headers:{
        //                 'content-type': 'application/json'
        //             },
        //             body: JSON.stringify(loggedUser)
        //         })
        //         .then(res => res.json())
        //         .then(data => {
        //             console.log('after getting the token ', data);
        //             localStorage.setItem('token', data.token)
        //         })
        //     }

        
            setLoading(false)
        })



        return ()=> unsubscribe()

    }, [])

    const authInfo ={
        createUser,
        setLoading,
        loading,
        user, 
        setUser,
        signInUser,
        signInWithGoogle,
        logOut


    }

    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;