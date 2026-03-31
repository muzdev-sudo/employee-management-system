import React from 'react'

const Header = ({ changeUser, data }) => {
  const logOutUser = () => {
    localStorage.removeItem('loggedInUser')
    changeUser(null)
  }

  return (
    <div className='flex items-end justify-between'>
        <h1 className='text-2xl font-medium text-white'>Hello <br /> <span className='text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400'>{data?.firstName || 'Admin'} 👋</span></h1>
        <button onClick={logOutUser} className='bg-red-600/90 hover:bg-red-500 transition-all duration-300 text-lg font-semibold text-white px-6 py-2.5 rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.4)] hover:shadow-[0_0_25px_rgba(220,38,38,0.6)] transform hover:-translate-y-1'>Log Out</button>
    </div>
  )
}

export default Header
