import React, { useState } from 'react'

const Login = ({hangleLogin}) => {
  
  
  const [email , setemail] = useState('nish');
  const [password , setpassword] = useState('');

    const submitHandle = (e)=>{
        e.preventDefault()
        hangleLogin(email,password)
        console.log('email',email)
        console.log('password',password)

        setemail("")
        setpassword("")
    }
  return (
    <>
    <div className='flex items-center justify-center h-screen w-screen'>
       <div className='border-2 border-blue-600 px-8 py-28 rounded-xl'>
         <form onSubmit={(e)=>{
            submitHandle(e)

         }} className='flex flex-col items-center justify-center'>
            <input
            value={email}
              onChange={(e)=>{
                setemail(e.target.value)
              }}            
            required className=' text-white outline-none border-2 bg-transparent border-blue-600 rounded-full py-3 px-5 text-xl placeholder:text-gray-400' type="email" placeholder='Enter Your Email' />
            <input
            value={password}
            onChange={(e)=>{
              setpassword(e.target.value)
            }}
            required className=' text-white outline-none border-2 bg-transparent border-blue-600 rounded-full py-3 px-5 mt-5 text-xl placeholder:text-gray-400' type="Password" placeholder='Enter Your Password' />
            <button className='text-white outline-none  border-2 bg-blue-600 border-blue-600 rounded-full py-3 px-8 mt-14 text-xl placeholder:text-white'>Login</button>
         </form>
       </div>
    </div>    
    </>
  )
}

export default Login
