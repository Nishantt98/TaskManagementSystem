import React, { useState } from 'react'

const Header = (props) => {

    // const [username, setusername] = useState(' ')
    // if (!data) {
    //     setusername('admin')
    // }
    // else {
    //     setusername(data.fullName)
    // }

    const logOutUser = ()=>{
        localStorage.setItem('loginInUser','')
        props.changeUser('')
        // window.location.reload()
    }

    return (
        <div className='flex items-end justify-between text-white font-bold text-xl'>
            <h2 className='text-2xl font-medium'>Hello <br /> <span className='text-3xl font-semibold'>Username 🖐</span></h2>
            <button onClick={logOutUser} className='bg-red-600 px-3 py-1 rounded-s-sm'>Log Out</button>
        </div>
    )
}

export default Header
