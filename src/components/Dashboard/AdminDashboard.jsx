import React from 'react'
import Header from './Header'
import CreateTask from './CreateTask'
import AllTask from './AllTask'

const AdminDashboard = ({ changeUser }) => {
  return (
    <div className='h-screen w-full p-10 bg-[#111111]'>
        <Header changeUser={changeUser} data={{firstName: 'Admin'}} />
        <div className='flex flex-col lg:flex-row gap-10 mt-10 h-[calc(100vh-160px)]'>
            <div className='w-full lg:w-1/2 h-full'>
                <CreateTask />
            </div>
            <div className='w-full lg:w-1/2 h-full'>
                <AllTask />
            </div>
        </div>
    </div>
  )
}
export default AdminDashboard