import React from 'react'
import Header from './Header'
import TaskListNumbers from './TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const Employeedashboard = ({ changeUser, data }) => {
  return (
    <div className='p-10 bg-[#111111] min-h-screen'>
        <Header changeUser={changeUser} data={data} />
        <TaskListNumbers data={data} />
        <TaskList data={data} />
    </div>
  )
}

export default Employeedashboard