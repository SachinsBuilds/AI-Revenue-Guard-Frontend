'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

export default function Login(){
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const router  = useRouter()

    async function handleLogin(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault()
        const res = await fetch('https://ai-revenue-guard-production-e990.up.railway.app/api/auth/login',{
            method:'POST',
            headers:{'Content-type':'application/json'},
            body:JSON.stringify({email,password})
        })
        const data = await res.json()
        console.log('Login response:', data) 
        if(data.token){
            localStorage.setItem("token",data.token)
            router.push('/dashboard')
        }
    }

     return (
    // <div  className='min-h-screen flex items-center justify-center bg-gray-950'>
    // <div className='bg-gray-950 p-8 rounded-xl w-96 mt-50 shadow-lg shadow-blue-500/50 text-center'>
    //     <form method='post' onSubmit={handleLogin}>
    //         <input onChange={e => setEmail(e.target.value)} type="email" placeholder='Enter Email' />
    //         <input onChange={e => setPassword(e.target.value)} type="password" placeholder='Enter password' />
    //         <button type='submit'>Login</button>
    //     </form>
    // </div>
    // </div>
        <div  className='min-h-screen flex items-center justify-center bg-gray-950'>
    <div className='bg-gray-950 p-8 rounded-xl w-96 mt-50 shadow-lg shadow-blue-500/50 text-center'>
    {/* <img src={'D:\ai-revenue-guard saas\frontend\ai-revenue-guard-frontend\public\lucid-origin_A_modern_minimalist_tech_logo_for_AI_Revenue_Guard_dark_background_a_shield_shap-0.jpg'} alt="" /> */}
        <h2 className='text-2xl tracking-wider font-bold'>AI Revenue Guard</h2>
        <p className='tracking-tight text-slate-500 text-center mb-6'>Login in to your Account</p>
        <form onSubmit={handleLogin} className='flex flex-col gap-1'>
           
            <label htmlFor="" className='flex flex-col text-slate-400 text-sm mr-68'>Email<br />
            <input className='mt-1 bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white shadow-xs outline-none focus:shadow-blue-500 w-80'  onChange={e => setEmail(e.target.value)} type="email" placeholder='Enter Email' /></label><br />
            <label htmlFor="" className='flex flex-col text-slate-400 text-sm mr-65'>Password<br /><input className='mt-1 bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white shadow-xs outline-none focus:shadow-blue-500 w-80'  onChange={e => setPassword(e.target.value)} type="password" placeholder='Enter Password' /></label><br />
            <button className='mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition-colors cursor-pointer' type='submit'>Login</button>
            <fieldset><legend className='text-white'>Or</legend></fieldset>
            <Link href='/api/auth/signin'><button className='bg-gray-900 text-center h-8 rounded-lg font-medium tracking-tight cursor-pointer w-80'>Create an Account</button></Link>
        </form>
    </div>
    </div>
  )
}
