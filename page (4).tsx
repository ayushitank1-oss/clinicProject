'use client'
import React, { useState } from 'react';

function viewQueue() {
    const token = localStorage.getItem("token");
    const [date,setDate]=useState("");
    async function viewlist(){
        const res= await fetch("https://cms.sampaaran.cloud/queue",{
            body:JSON.stringify(date),
            headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        }
        })
        const answer= await res.json();
        console.log(answer)
    }
  return (
    <form>
      <div className="mb-3">
    <label htmlFor="exampleInputEmail1" className="form-label">Date</label>
    <input type="text" onChange={(e)=>setDate(e.target.value)} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
   </div>
    </form>
  );
}

export default viewQueue;
