
'use client'

import { useRouter } from 'next/navigation';
import React, { useState } from 'react'

function Login() {
    
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleData(e: React.FormEvent) {
        e.preventDefault();
        const LOGIN_API = "https://cmsback.sampaarsh.cloud/auth/login";

        const res = await fetch(LOGIN_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        localStorage.setItem("token", data.token); 
        
        if(data.user.role=='admin'){
        router.push("/admin/dashboard");
        }
        else if(data.user.role=='doctor'){
           router.push("/doctor/dashboard")
        }
        else if(data.user.role=='patient'){
           router.push("/patient/dashboard")
        }
        else{
          router.push("/receptionist/dashboard")
        }
        
    }
    return (
        <div className='grid grid-cols-3'>
            <form onSubmit={handleData} className='flex flex-col col-start-2'>
                <input
                    name='UserName'
                    type='text'
                    value={email}
                    placeholder='UserName'
                    className='border border-black m-5'
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    name='password'
                    type='password'
                    value={password}
                    placeholder='password'
                    className='border border-black m-5'
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    type="submit"
                    className='text-blue-500 bg-blue-200 m-5 p-3'
                >
                    login
                </button>
            </form>
        </div>
    );
}

export default Login