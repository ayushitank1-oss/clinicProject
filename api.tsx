"use client";
const BASE_URL = "https://cmsback.sampaarsh.cloud"

export async function apiFetch(endpoint: string, options: RequestInit = {}) {
    const token = localStorage.getItem("token");
    
    const res = await fetch(BASE_URL + endpoint, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        }
    })
    const data=await res.json();
    const finalData=[
        data.id,
        data.name,
        data.code,
        data.createdAt,
        data.userCount,
        data.queueCount,
        data.appointmentCount
    ]
     console.log("data", data, "final data",finalData);
    return finalData;
}