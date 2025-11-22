import React, { useState } from 'react'
import NewTask from '../component/TaskList/NewTask'
import { useCallback } from 'react'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthProvider'




const CreateTask = () => {

    const [userData,setuserData] = useContext(AuthContext)

    const [taskTitle, settaskTitle] = useState('')
    const [taskDate, settaskDate] = useState('')
    const [Description, setDescription] = useState('')
    const [asignto, setasignto] = useState('')
    const [category, setCategory] = useState('')

    const [NewTask, setNewTask] = useState({})

    const submitHandlar = (e) => {
        e.preventDefault()

        setNewTask({ taskTitle, taskDate, Description, category, active: false, newTask: true, failed: false, completed: false })


        const data = userData
        console.log(data);
        

        data.forEach((elem)=>{
            if(asignto === elem.fullName){
                elem.tasks.push(NewTask)
                elem.taskcounts.newtask =  elem.taskcounts.newtask+1
            }
        })
        setuserData(data)
        console.log(data);
        
    
        settaskTitle('')
        settaskDate('')
        setDescription('')
        setasignto('')
        setCategory('')




    }
    return (
        <div className='h-[70%] w-full bg-black mt-10 border-1 rounded-xl'>
            <form onSubmit={(e) => {
                submitHandlar(e)
            }} className=' flex items-start justify-between p-14 border-1 border-none rounded-xl' >
                <div>
                    <div>
                        <h3 >Task Title</h3>
                        <input
                            value={taskTitle}
                            onChange={(e) => {
                                settaskTitle(e.target.value)
                            }}
                            className='mt-0.5 mb-3 px-3 pr-60 py-1 border border-white-500 rounded placeholder-amber-50' type="text" placeholder='enter your task' />
                    </div>
                    <div>
                        <h3>Date</h3>
                        <input
                            value={taskDate}
                            onChange={(e) => {
                                settaskDate(e.target.value)
                            }}
                            className='border border-white-500 rounded mt-0.5 px-3 pr-72 py-1 mb-3 placeholder-amber-50' type="date" placeholder='enter your date' />
                    </div>
                    <div>
                        <h3>Asign to</h3>
                        <input
                            value={asignto}
                            onChange={(e) => {
                                setasignto(e.target.value)
                            }}
                            className='border border-white-500 rounded mt-0.5 px-3 pr-60 py-1 mb-3 placeholder-amber-50' type="text" />
                    </div>
                    <div>
                        <h3>Category</h3>
                        <input
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value)
                            }}
                            className='border border-white-500 rounded mt-0.5 px-3 pr-60 py-1 mb-3 placeholder-amber-50' type="text" placeholder='Java Development etc..' />
                    </div>
                </div>
                <div className='mx-24'>
                    <h3>Description</h3>
                    <textarea
                        value={Description}
                        onChange={(e) => {
                            setDescription(e.target.value)
                        }}
                        className='mt-1 border border-white-400 rounded px-2 pr-56 placeholder-amber-50 ' name="taskname" id="" cols="30" rows="7" placeholder='enter your description'></textarea>
                    <button className='mt-2 bg-red-600 px-52 py-3   rounded'>Create Task</button>
                </div>

            </form >
        </div >
    )
}

export default CreateTask
