import React,{useState,useContext} from 'react'
import UserContext from '../userContext/userContext'

function Profile() {


  const {user}=useContext(UserContext);  
  if(!user) return (<div>Please Login</div>)
  return <div>Hi {user.username}</div>  
}

export default Profile
