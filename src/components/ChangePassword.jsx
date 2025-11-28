import React from 'react'

const ChangePassword = () => {
  return (
    <>
        <div className="flex flex-col gap-5 p-5 bg-[#FAF9F9]">
            <div className="text-[#298E9E] text-[32px] font-semibold">
        Change Password
      </div>
      <div className='w-full md:w-[55%] bg-[#FFFFFF] p-5 rounded-[24px] border border-[#E5E5E5]'>
            <form action="">
                <div className='flex flex-col gap-5'>
                    <div className="flex flex-col gap-3">
                  <label className="text-[14px] font-semibold" htmlFor="">
                    Old Password
                  </label>
                  <input
                    placeholder="Old Password"
                    className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] font-medium p-4 text-[16px] text-[#5F5F5F]"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-[14px] font-semibold" htmlFor="">
                    New Password
                  </label>
                  <input
                    placeholder="New password"
                    className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] font-medium p-4 text-[16px] text-[#5F5F5F]"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-[14px] font-semibold" htmlFor="">
                    Confirm Password
                  </label>
                  <input
                    placeholder="Confirm Password"
                    className="border bg-[#FAF9F9] border-[#E5E5E5] rounded-[50px] font-medium p-4 text-[16px] text-[#5F5F5F]"
                  />
                </div>
                <div>
                    <button className='w-full bg-[#298E9E] text-[#FFFFFF] text-[14px] font-medium py-3 rounded-[100px]'>Update Password</button>
                </div>
                </div>
            </form>
      </div>
        </div>
        
    </>
  )
}

export default ChangePassword