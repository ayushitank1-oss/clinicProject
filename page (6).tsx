'use client'
import React, { useEffect, useState } from 'react';

function page() {
    const [appoints,setAppoints]=useState<any[]>([]);
    useEffect(() => {
        async function fetchData() {
          getAppointment()
        }
        fetchData();
      }, [])
    async function getAppointment(){
        const token= localStorage.getItem("token")
         const points= await fetch("https://cmsback.sampaarsh.cloud/appointments/my",{
            headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        }
        })
        const answer= await points.json();
        console.log(answer)
         setAppoints(answer);
    }
  return (
  <div>
    {appoints && appoints.length > 0 ? (
      appoints.map((d) => (
        <div key={d.id}>
          <p>ID: {d.id}</p>
          <p>Date: {d.appointmentDate}</p>
          <p>Clinic:{d.clinicId}</p>
          <p>Token : {d.queueEntry.tokenNumber}</p>
          <p>Status : {d.queueEntry.status}</p>
        </div>
      ))
    ) : (
      <p>Loading or no data found...</p>
    )}
  </div>
);
}

export default page;
