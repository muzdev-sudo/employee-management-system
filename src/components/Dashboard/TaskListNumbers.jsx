import React from 'react'

const TaskListNumbers = ({ data }) => {
  return (
    <div className='flex mt-10 justify-between gap-6 w-full'>
        <div className='rounded-2xl w-[25%] py-8 px-9 bg-amber-500 shadow-[0_8px_30px_rgba(245,158,11,0.2)] transform hover:scale-105 transition-all duration-300 backdrop-blur-md bg-opacity-90 border border-amber-400/30 text-white'>
            <h2 className='text-5xl font-extrabold drop-shadow-md'>{data.taskCounts.newTask}</h2>
            <h3 className='text-xl mt-2 font-semibold tracking-wide'>New Task</h3>
        </div>
        <div className='rounded-2xl w-[25%] py-8 px-9 bg-indigo-500 shadow-[0_8px_30px_rgba(99,102,241,0.2)] transform hover:scale-105 transition-all duration-300 backdrop-blur-md bg-opacity-90 border border-indigo-400/30 text-white'>
            <h2 className='text-5xl font-extrabold drop-shadow-md'>{data.taskCounts.active}</h2>
            <h3 className='text-xl mt-2 font-semibold tracking-wide'>Active Task</h3>
        </div>
        <div className='rounded-2xl w-[25%] py-8 px-9 bg-emerald-500 shadow-[0_8px_30px_rgba(16,185,129,0.2)] transform hover:scale-105 transition-all duration-300 backdrop-blur-md bg-opacity-90 border border-emerald-400/30 text-white'>
            <h2 className='text-5xl font-extrabold drop-shadow-md'>{data.taskCounts.completed}</h2>
            <h3 className='text-xl mt-2 font-semibold tracking-wide'>Completed Task</h3>
        </div>
        <div className='rounded-2xl w-[25%] py-8 px-9 bg-rose-500 shadow-[0_8px_30px_rgba(244,63,94,0.2)] transform hover:scale-105 transition-all duration-300 backdrop-blur-md bg-opacity-90 border border-rose-400/30 text-white'>
            <h2 className='text-5xl font-extrabold drop-shadow-md'>{data.taskCounts.failed}</h2>
            <h3 className='text-xl mt-2 font-semibold tracking-wide'>Failed Task</h3>
        </div>
    </div>
  )
}

export default TaskListNumbers
