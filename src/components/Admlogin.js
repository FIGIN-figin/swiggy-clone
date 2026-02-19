import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";

const Admlogin = () => {
  const[username,setusername]=useState("")
  const[password,setpassword]=useState("")
  const navigate=useNavigate()
  const proceedLogin=(e)=>
  {
     if(username===""||password==="")
    {
      toast.error("plaese enter your username and password")
    }

    
    e.preventDefault();
    fetch("http://localhost:1000/admin")
    .then((res)=>res.json())
    .then((resp)=>
    {
      const admin=resp.find((a)=>
      a.username==username && a.password==password
      )
      if(admin)
      {
        toast.success("login succesfull")
        navigate("/admindash")
        
      }
       else if(!admin)
      {
        toast.error("Invalid username or password")
      }
     
    }
    
    )
    .catch((error)=>
    {
      console.log("error loading data",error)
    }
    )
   
    
  }
  return (
    <div className='admlog'>
 <div className="login-container">
      <form onSubmit={proceedLogin} className="login-box">
        <div className="heading">
          <h1>ADMIN LOGIN</h1>
        </div>

        <input
          value={username}
          onChange={(e) => setusername(e.target.value)}
          placeholder="Username"
        />

        <input
          value={password}
          onChange={(e) => setpassword(e.target.value)}
          type="password"
          placeholder="Password"
        />

        <button type="submit" className="submit">LOGIN</button>
        </form>
        </div>

    </div>
  )
}

export default Admlogin