import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'

const AllTask = () => {
   const [userData, setUserData] = useContext(AuthContext)

   return (
    <div className='bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] h-full flex flex-col'>
        <h2 className='text-3xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400'>Employee Logs</h2>
        
        <div className='bg-indigo-500/80 backdrop-blur-sm shadow-[0_4px_15px_rgba(99,102,241,0.3)] mb-4 py-4 px-6 flex justify-between rounded-xl font-bold text-white tracking-wide border border-indigo-400/30'>
            <h2 className='w-1/5'>Employee</h2>
            <h3 className='w-1/5 text-center'>New Task</h3>
            <h5 className='w-1/5 text-center'>Active</h5>
            <h5 className='w-1/5 text-center'>Completed</h5>
            <h5 className='w-1/5 text-center'>Failed</h5>
        </div>

        <div className='overflow-y-auto scrollbar-hide pb-2 flex-grow pr-2'>
            {userData && userData.employees.map((elem, idx) => {
                return (
                    <div key={idx} className='bg-black/40 border border-white/10 mb-3 py-4 px-6 flex justify-between rounded-xl hover:border-indigo-500/50 hover:bg-black/60 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/10 cursor-default'>
                        <h2 className='w-1/5 font-semibold text-white truncate'>{elem.firstName}</h2>
                        <h3 className='w-1/5 text-center text-amber-500 font-bold drop-shadow-md'>{elem.taskCounts.newTask}</h3>
                        <h5 className='w-1/5 text-center text-indigo-400 font-bold drop-shadow-md'>{elem.taskCounts.active}</h5>
                        <h5 className='w-1/5 text-center text-emerald-500 font-bold drop-shadow-md'>{elem.taskCounts.completed}</h5>
                        <h5 className='w-1/5 text-center text-rose-500 font-bold drop-shadow-md'>{elem.taskCounts.failed}</h5>
                    </div>
                )
            })}
        </div>
    </div>
   )
}
export default AllTask
