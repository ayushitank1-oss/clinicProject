'use client'
import { apiFetch } from '@/app/utils/api';
import Link from 'next/link';

import React, { useEffect, useState } from 'react';

 function dashboard() {
    const [data,setData]=useState<any[]>([]);
    useEffect(() => {
    async function fetchData() {
      const result = (await apiFetch('/admin/clinic'));
      setData(result);
    //   console.log(data);
    }
    fetchData();
  }, []);
  return (
    
    <div className="container">
        <div className="row align-items-start">
            <div className='col-6'>

            </div>
            <div className="col">
                <Link href='/admin/clinic' type="button"  className="btn btn-primary">My Clinic</Link>
            </div>
            <div className="col">
                <Link href="/admin/users" type="button" className="btn btn-primary">Users</Link>
            </div>
            <div className="col">
                <Link href="/" type="button" className="btn btn-primary">Log Out</Link>
            </div>
            
        </div>
        <div>
            <div className='container'>
                <div className='row'>
                    {data[1]}
                </div>
                <div className='row'>
                   Clinic Code: {data[2]}
                </div>
                <div className='row'>
                   Users: {data[4]}
                </div>
                <div className='row'>
                   Appointments: {data[6]}
                </div>
            </div>
        </div>
    </div>
  );
}

export default dashboard;
