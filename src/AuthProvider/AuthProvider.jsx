import React, { useEffect, useState } from 'react';
import AuthContext from './AuthContext';
import { auth } from './firebase.init';
import { createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { GoogleAuthProvider } from "firebase/auth";

const provider = new GoogleAuthProvider();

const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading]= useState(true);
  

  const register = (email, password)=>{
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password)
  };

  const login =(email, password)=>{
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password)
  };

  const resetPassword = (email)=>{
    setLoading(true);
    return sendPasswordResetEmail(auth, email)
  };

  const PopUpLogIn =()=>{
    setLoading(true);
    return signInWithPopup(auth, provider)
  };

  const logout =()=>{

    return signOut(auth)
  };



  
  useEffect(()=>{

    const unsubscrib = onAuthStateChanged(auth, (CurrentUser) => {

          if (CurrentUser) {

            // console.log(CurrentUser);
            setUser(CurrentUser);
            setLoading(false);

          } else {
            console.log("User is not Logged In");
            setUser(null);
            setLoading(false);
          }

          return ()=>{
            unsubscrib();
          }
      });
    },
   [user]
  );


  const authInfo = {
    user, loading, register, login, PopUpLogIn, setUser, logout, resetPassword
  };



  return (
    <AuthContext value={authInfo}>{children}</AuthContext>
  );
};

export default AuthProvider;