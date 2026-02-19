import React, { useEffect, useState } from "react";

const Me = () => {
  const [user,setUser]=useState("")

  useEffect(()=>
  {
      const data=localStorage.getItem("loggedUser")
      console.log(data)

      if(data)
      {
        try{
        setUser(JSON.parse(data))
        }
        catch(error)
        {
          console.log("error loadiong data",error)
        }
      }
      if(!user)
      {
        <p>Loadinng user info</p>
      }
  },[])

  return (
   <div className="user-card">
  <h2>User Info</h2>
  <p><strong>Name:</strong> {user.name}</p>
  <p><strong>Email:</strong> {user.email}</p>
  <p><strong>Phone:</strong> {user.phone}</p>
  <p><strong>Address:</strong> {user.address}</p>
  <p><strong>Gender:</strong> {user.gender}</p>
  <p><strong>Country:</strong> {user.country}</p>
</div>

  );
};

export default Me;
