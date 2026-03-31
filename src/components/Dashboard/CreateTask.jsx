import React, { useState, useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'

const CreateTask = () => {
    
    return (
        <div className='p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] h-full overflow-y-auto scrollbar-hide'>
            <h2 className='text-3xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400'>Create New Task</h2>
            <form className='flex flex-wrap w-full items-start justify-between'>
                <div className='w-full mb-5'>
                    <h3 className='text-sm text-gray-300 mb-2 font-semibold tracking-wide'>Task Title</h3>
                    <input className='text-base py-3 px-4 w-full rounded-lg outline-none bg-black/30 border border-white/10 focus:border-emerald-500 focus:bg-black/50 transition-all duration-300' type="text" placeholder='e.g., Make a UI design' />
                </div>
                <div className='w-full mb-5'>
                    <h3 className='text-sm text-gray-300 mb-2 font-semibold tracking-wide'>Date</h3>
                    <input className='text-base py-3 px-4 w-full rounded-lg outline-none bg-black/30 border border-white/10 focus:border-emerald-500 focus:bg-black/50 transition-all duration-300 text-gray-300 cursor-pointer' type="date" />
                </div>
                <div className='w-full mb-5'>
                    <h3 className='text-sm text-gray-300 mb-2 font-semibold tracking-wide'>Assign to</h3>
                    <input className='text-base py-3 px-4 w-full rounded-lg outline-none bg-black/30 border border-white/10 focus:border-emerald-500 focus:bg-black/50 transition-all duration-300' type="text" placeholder='Employee Name' />
                </div>
                <div className='w-full mb-5'>
                    <h3 className='text-sm text-gray-300 mb-2 font-semibold tracking-wide'>Category</h3>
                    <input className='text-base py-3 px-4 w-full rounded-lg outline-none bg-black/30 border border-white/10 focus:border-emerald-500 focus:bg-black/50 transition-all duration-300' type="text" placeholder='e.g., Design, Dev, Marketing' />
                </div>
                <div className='w-full mb-8'>
                    <h3 className='text-sm text-gray-300 mb-2 font-semibold tracking-wide'>Description</h3>
                    <textarea className='w-full h-36 text-base py-3 px-4 rounded-lg outline-none bg-black/30 border border-white/10 focus:border-emerald-500 focus:bg-black/50 transition-all duration-300 resize-none' placeholder='Detailed description of the task...'></textarea>
                </div>
                <button className='bg-emerald-500 hover:bg-emerald-400 py-4 text-white font-bold tracking-wider text-lg w-full rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(16,185,129,0.3)] hover:shadow-[0_4px_30px_rgba(16,185,129,0.5)] transform hover:-translate-y-1'>
                    Create Task
                </button>
            </form>
        </div>
    )
}
export default CreateTask
