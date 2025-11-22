import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthProvider'

const AllTask = () => {

  const [userData,setuserData] = useContext(AuthContext)
  return (
    <div className='bg-black px-10 pt-4 rounded h-48 '>
      <div className='bg-red-400 mb-2 py-2 px-4 border-1 rounded flex justify-between'>
        <h2 className=' w-1/5 y-0.5 px-1'>Employee Name</h2>
        <h3 className=' w-1/5 y-0.5 px-1'>New Task</h3>
        <h5 className=' w-1/5 y-0.5 px-1'>Active Task</h5>
        <h5 className=' w-1/5 y-0.5 px-1'>Complete Task</h5>
        <h5 className=' w-1/5 y-0.5 px-1'>Failed Taks</h5>
      </div>
      <div className='h-[65%] overflow-auto'>
        {userData.map((elem,idx) => {
          return (
            <div key={idx} className='bg-transparent border-emerald-500 mb-2 py-2 px-4 border rounded flex justify-between'>
              <h2 className='text-white-400 w-1/5 y-0.5 px-1'>{elem.fullName}</h2>
              <h3 className='text-blue-700 w-1/5 y-0.5 px-1'>{elem.taskcounts.newtask}</h3>
              <h5 className='text-red-700 w-1/5 y-0.5 px-1'>{elem.taskcounts.active}</h5>
              <h5 className='text-green-800 w-1/5 y-0.5 px-1'>{elem.taskcounts.complete}</h5>
              <h5 className='text-red-800 w-1/5 y-0.5 px-1'>{elem.taskcounts.failed}</h5>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AllTask
