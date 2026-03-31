import React, { useState } from 'react'

const Login = ({ handleLogin }) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        handleLogin(email, password)
        setEmail("")
        setPassword("")
    }

    return (
        <div className='flex h-screen w-screen items-center justify-center bg-[#111111] overflow-hidden'>
            <div className='relative z-10 w-full max-w-md p-10 mx-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl'>
                {/* Micro-animations and glow effects */}
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-emerald-500 rounded-full mix-blend-multiply filter blur-[60px] opacity-40 animate-pulse"></div>
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-500 rounded-full mix-blend-multiply filter blur-[60px] opacity-40 animate-pulse" style={{ animationDelay: '2s' }}></div>
                
                <h2 className='text-4xl font-extrabold text-white text-center mb-8 tracking-wide drop-shadow-md'>
                    Welcome Back<span className='text-emerald-500'>.</span>
                </h2>
                <form 
                    onSubmit={submitHandler}
                    className='flex flex-col items-center justify-center gap-6 relative z-10'
                >
                    <div className='w-full'>
                        <input 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required 
                            className='w-full outline-none bg-black/20 border border-white/20 rounded-lg py-4 px-5 text-white text-lg placeholder:text-gray-400 focus:border-emerald-500 focus:bg-black/40 transition-all duration-300' 
                            type="email" 
                            placeholder='Enter your email' 
                        />
                    </div>
                    <div className='w-full'>
                        <input 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required 
                            className='w-full outline-none bg-black/20 border border-white/20 rounded-lg py-4 px-5 text-white text-lg placeholder:text-gray-400 focus:border-emerald-500 focus:bg-black/40 transition-all duration-300' 
                            type="password" 
                            placeholder='Enter password' 
                        />
                    </div>
                    
                    <button className='mt-4 text-white font-bold tracking-wider bg-emerald-500 hover:bg-emerald-400 transition-all duration-300 py-4 px-8 w-full rounded-lg shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transform hover:-translate-y-1'>
                        Secure Login
                    </button>
                </form>
            </div>
        </div>
  )
}

export default Login