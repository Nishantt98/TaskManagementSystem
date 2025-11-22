import React from 'react'

const AcceptTask = ({ data }) => {
    return (
        <div className='flex-shrink-0 h-full bg-amber-300 w-[300px] rounded-xl'>
            <div className='flex items-center justify-between p-4'>
                <button className='bg-amber-500 px-3 py-1 rounded font-bold' >{data.category}</button>
                <h5 className='text-sm font-semibold'>{data.taskDate}</h5>
            </div>
            <h1 className='text-xl font-bold px-5 '>{data.taskTitle}</h1>
            <p className='px-5 py-2 font-medium my-2 text-sm'>{data.taskDescription}</p>
            <div className='flex justify-around mt-2'>
                <button className='bg-green-500 py-1 px-2 text-sm rounded'>Complete Task</button>
                <button className='bg-red-500 py-1 px-2 text-sm rounded'>Failed Task</button>
            </div>
        </div>
    )
}

export default AcceptTask
