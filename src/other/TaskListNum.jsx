import React from 'react'

const TaskListNum = ({ data }) => {
    return (
        <div className='flex mt-8 justify-between gap-5 screen'>
            <div className='p-10 px-10 py-8 w-[45%] bg-blue-500 rounded-xl'>
                <h1 className='text-3xl text-white font-semibold'>{data.taskcounts.newtask}</h1>
                <h1 className='text-xl text-white font-semibold'>New Task</h1>
            </div>
            <div className='p-10 px-10 py-8 w-[45%] bg-amber-300 rounded-xl'>
                <h1 className='text-3xl text-white font-semibold'>{data.taskcounts.active}</h1>
                <h1 className='text-xl text-white font-semibold'>Active Task</h1>
            </div>
            <div className='p-10 px-10 py-8 w-[45%] bg-emerald-700 rounded-xl'>
                <h1 className='text-3xl text-white font-semibold'>{data.taskcounts.complete}</h1>
                <h1 className='text-xl text-white font-semibold'>Complete Task</h1>
            </div>
            <div className='p-10 px-10 py-8 w-[45%] bg-fuchsia-600 rounded-xl'>
                <h1 className='text-3xl text-white font-semibold'>{data.taskcounts.failed}</h1>
                <h1 className='text-xl text-white font-semibold'>Failed Task</h1>
            </div>
        </div>
    )
}

export default TaskListNum
