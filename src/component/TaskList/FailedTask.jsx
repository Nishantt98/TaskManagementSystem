import React from 'react'

const FailedTask = ({data}) => {
  return (
    <div className='flex-shrink-0 h-full bg-fuchsia-600 w-[300px] rounded-xl'>
                <div className='flex items-center justify-between p-4'>
                    <button className='bg-fuchsia-800 px-3 py-1 rounded font-bold' >{data.category}</button>
                    <h5 className='text-sm font-semibold'>{data.taskDate}</h5>
                </div>
                <h1 className='text-xl font-bold px-5 '>{data.taskTitle}</h1>
                
              <p className='px-5 py-2 font-medium my-2 text-sm'>{data.taskDescription}</p>
              <div className='mt-4 flex justify-center'>
                <button className='bg-green-500 px-5 py-1 text-sm rounded'>Failed Task</button>
            </div>
            </div>
  )
}

export default FailedTask
