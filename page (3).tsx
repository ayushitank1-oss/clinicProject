'use client'
import { apiFetch } from '@/app/utils/api';
import React, { useState } from 'react';

function bookAppointment() {
    const [date,setDate]=useState("");
    const [time,satTime]=useState("");
    async function booKAppointment(){
        const data={
            "appointmentDate":date,
            "timeSlot":time
        }
        const res= await apiFetch("/appointments",{
            method:"POST",
            body:JSON.stringify(data),
        });
        console.log(res);
    }
  return (
    <form onSubmit={booKAppointment}>
  <div className="mb-3">
    <label htmlFor="exampleInputEmail1" className="form-label">Date</label>
    <input type="text" onChange={(e)=>setDate(e.target.value)} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
    {/* <div id="text" className="form-text">We'll never share your email with anyone else.</div> */}
  </div>
  <div className="mb-3">
    <label htmlFor="exampleInputPassword1" className="form-label">Time slot</label>
    <input type="text" onChange={(e)=>satTime(e.target.value)} className="form-control" id="exampleInputPassword1"/>
  </div>
  <button type="submit" className="btn btn-primary">Submit</button>
</form>
  );
}

export default bookAppointment;
