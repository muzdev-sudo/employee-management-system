import React from 'react'

const NewTask = ({ data }) => {
  return (
    <div className='flex-shrink-0 h-full w-[350px] p-6 bg-amber-500/10 border border-amber-500/30 rounded-2xl backdrop-blur-md shadow-[0_8px_30px_rgba(245,158,11,0.1)] flex flex-col justify-between transform transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(245,158,11,0.3)]'>
        <div>
            <div className='flex justify-between items-center'>
                <h3 className='bg-amber-600 text-sm px-3 py-1 rounded-md font-semibold text-white'>{data.category}</h3>
                <h4 className='text-sm text-gray-300 font-medium'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-6 text-2xl font-bold text-white tracking-wide'>{data.taskTitle}</h2>
            <p className='text-sm mt-3 text-gray-300 leading-relaxed'>
                {data.taskDescription}
            </p>
        </div>
        <div className='mt-6 flex'>
            <button className='bg-indigo-500 hover:bg-indigo-400 py-2 px-4 text-sm rounded-lg text-white font-bold w-full transition-colors shadow-[0_4px_15px_rgba(99,102,241,0.3)]'>Accept Task</button>
        </div>
    </div>
  )
}
export default NewTask