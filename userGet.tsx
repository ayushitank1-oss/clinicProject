"use client";
const BASE_URL = "https://cmsback.sampaarsh.cloud"

export async function userGet() {
    const token = localStorage.getItem("token");
    
    const res = await fetch("https://cmsback.sampaarsh.cloud/admin/users",{
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            
        }
    });
    const data=await res.json();
    
      console.log("data", data, );
    return data;
}