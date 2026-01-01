import React,{useState,useContext} from "react";
import UserContext from "../userContext/userContext.js";


export default function Login()
{
    const [password,setPassword]=useState('');
    const [username,setUsername]=useState('');

    const {setUser}=useContext(UserContext);


    function handleClick()
    {
        return (setUser({username,password}))
    }
    return (
    <div>
        <h2>Login</h2>
        <input onChange={(e)=>setUsername(e.target.value)} type="text" value={username} placeholder="Username"/>
        <input type="text" onChange={(e)=>setPassword(e.target.value)} value={password} placeholder="Password"/>
        <button onClick={handleClick} type="button">Submit Me</button>
    </div>
    );
}