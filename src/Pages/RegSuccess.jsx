import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import Cookies from "js-cookie";
const RegSuccess = () => {
const navigate=useNavigate();


    useEffect(() => {
        setInterval(() => {
            Cookies.remove("auth_token");
         navigate("/login");

        }, 1000);
      },[])
  return (
    <>
       

            <div className='flex flex-col justify-between h-screen'>
            <div className='flex flex-col items-center justify-center p-5 md:p-15 gap-5 md:gap-8' >
                <div className='flex gap-2'>
                    <div><img src="/logoLeft.svg" alt="" /></div>
                    <div><img src="/logoRight.svg" alt="" /></div>
                </div>
            
            <div className='border border-[#E5E5E5] bg-[] p-8 gap-3 flex flex-col rounded-[24px] w-full md:w-[41%] items-center'>
                <div>
                    <img src="/tick.svg" alt="" />
                </div>
                <div className='text-[20px] font-bold'>
                    Registration Succesfull
                </div>
                <div className='text-[14px] font-medium text-center'>Your registration is successful. Our team is reviewing your details and will get back to you very soon.</div>
                </div>
        </div>
        <div className='flex justify-center'>
            <div className='text-[14px] font-regular py-5'>© 2025 Meds 15. All rights reserved</div>
        </div>
        </div>
    </>
  )
}

export default RegSuccess