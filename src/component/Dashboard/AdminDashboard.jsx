import React from 'react'
import Header from '../../other/Header'
import CreateTask from '../../other/CreateTask'
import AllTask from '../../other/AllTask'



const AdminDashboard = (props) => {
    return (
        <div className='font-black w-full p-20 flex flex-col gap-10'>
            <Header changeUser={props.changeUser} />
            <CreateTask changeUser={props.changeUser}/>
            <AllTask changeUser={props.changeUser} />
        </div>
    )
}

export default AdminDashboard
