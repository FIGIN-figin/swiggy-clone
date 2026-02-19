import React, { useEffect, useState } from 'react'

const Adminuser = () => {
  const [user,setuser]=useState([])
  useEffect(()=>
  {
    fetch("http://localhost:7000/users")
    .then((res)=>res.json())
    .then((resp)=>setuser(resp))
    .catch((error)=>
    console.log("error loading data",error)
    )
    
  },[]
  )
  return (
   <div>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Phone</th>
            <th>Gender</th>
            <th>Country</th>
          </tr>
        </thead>

        <tbody>
          {user.map((details) => (
            <tr key={details.id}>
              <td>{details.id}</td>
              <td>{details.name}</td>
              <td>{details.email}</td>
              <td>{details.address}</td>
              <td>{details.phno}</td>
              <td>{details.gender}</td>
              <td>{details.country}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

  )
}

export default Adminuser//json-server --watch db.json --port 3000
