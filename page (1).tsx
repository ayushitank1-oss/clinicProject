'use client'
import { apiFetch } from '@/app/utils/api';
import { userGet } from '@/app/utils/userGet';
import React, { useEffect, useState } from 'react';

function page() {
    const token = localStorage.getItem("token");
    
    const [data,setData]=useState<any[]>([]);
    useEffect(() => {
    async function fetchData() {
      const result = await userGet()
    //   console.log(result.json())
    // console.log(result)
      setData(result);
    }
    fetchData();
  }, []);
     const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [role,setRole]=useState("");
    const [phone,setPhone]=useState("");
    async function addUser() {
        
        console.log("handle called");
        const user={
            "name":name+"",
            "email":email+"",
            "password":password+"",
            "role":role+"",
            "phone":phone+"",
        }
        console.log("users",user)
        const res=await fetch("https://cmsback.sampaarsh.cloud/admin/users",{
            method:"POST",
            body: JSON.stringify(user),
            headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}), 
        }
        });
        //  console.log(res);
    }
  return (
    <div>
      <form onSubmit={addUser}>
            <div className="mb-3">
                <label  className="form-label">Name</label>
                <input type="text" onChange={(e)=>setName(e.target.value)} className="form-control" id="exampleInputPassword1"/>
            </div>
            <div className="mb-3">
                <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                <input type="email" onChange={(e)=>setEmail(e.target.value)} className="form-control" id="exampleInputEmail1" />
                <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
            </div>
            <div className="mb-3">
                <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                <input type="password" onChange={(e)=>setPassword(e.target.value)} className="form-control" id="exampleInputPassword1"/>
            </div>
            <div className="mb-3">
                <label htmlFor="exampleInputPassword1" className="form-label">Role</label>
                <input type="text" onChange={(e)=>setRole(e.target.value)} className="form-control" id="exampleInputPassword1"/>
            </div>
            <div className="mb-3">
                <label htmlFor="exampleInputPassword1" className="form-label">Phone</label>
                <input type="number" onChange={(e)=>setPhone(e.target.value)} className="form-control" id="exampleInputPassword1"/>
            </div>
            <button type="submit" className="btn btn-primary">Submit</button>
        </form>
        <div>
            {
            data[0]
            }
        </div>
    </div>
  );
}

export default page;
