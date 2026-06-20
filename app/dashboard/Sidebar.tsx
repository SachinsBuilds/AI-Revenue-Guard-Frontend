'use client'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import {  Play } from 'lucide-react';
import { Settings } from 'lucide-react';
import { FolderOpenDot } from 'lucide-react';
import { LayoutDashboard } from 'lucide-react';
import { ShieldCheck } from 'lucide-react';
import { LogOut } from 'lucide-react';
interface User{
  user: string
  username:string,
  email:string
}

const Sidebar = () => {
     const [user,setUser] = useState<User>({user:'',username:'',email:''})
       useEffect(() => {
             async function getdata(){
               const gettoken = localStorage.getItem('token')
             const res = await fetch('https://ai-revenue-guard-production-e120.up.railway.app/stats',{
           method:'GET',
           headers:{'Content-type':'application/json',
             'Authorization':`Bearer ${gettoken}`
           },
           
         })
         const data = await res.json()
         console.log(data)
         if(data.user)  setUser(data.user)
         
     
     
     
     
       }
     getdata()
         },[])
  return (
    // <div className='w-50 bg-slate-800 h-165'>
    //     <h1>AI Revenue Guard</h1>
    //     <p>Analytics</p>
    //     <Link href='/dashboard'><button>Dashboard</button><br /></Link>
    //     <Link href='/project'><button>Projects</button><br /></Link>
    //     <Link href='/settings'><button>Settings</button></Link>


    //     <h3>{user.username}</h3>
    //     <p>{user.email}</p>

    //     <button>Logout</button>
    // </div>

     <div className='w-64 bg-gray-950 h-screen flex flex-col justify-between p-4 border-r border-gray-800 fixed shadow-gray-800'>


      <div>
        <div className='mb-8 mt-2'>
          <h1 className='text-white font-bold text-lg flex items-center gap-2'><ShieldCheck />AI Revenue Guard</h1>
          <p className='text-gray-500 text-xs ml-8'>Analytics</p>
        </div>
        <nav className='flex flex-col gap-1'>
          <Link href='/dashboard'>
            <div className='flex items-center gap-3 px-3 py-2 rounded-md text-white active:bg-blue-600 cursor-pointer'>
              <span className='flex items-center gap-2'><LayoutDashboard />Dashboard</span>
            </div>
          </Link>
          <Link href='/project'>
            <div className='flex items-center gap-3 px-3 py-2 rounded-md text-gray-400 hover:bg-gray-800 hover:text-white cursor-pointer transition-colors active:bg-blue-600 '>
              <span className='flex items-center gap-2'><FolderOpenDot />Projects</span>
            </div>
          </Link>
          {/* <Link href='/demo'>
            <div className='flex items-center gap-3 px-3 py-2 rounded-md text-gray-400 hover:bg-gray-800 hover:text-white cursor-pointer transition-colors active:bg-blue-600'>
              <span>Demo</span>
            </div>
          </Link> */}
          <Link href='/settings'>
            <div className='flex items-center gap-3 px-3 py-2 rounded-md text-gray-400 hover:bg-gray-800 hover:text-white cursor-pointer transition-colors active:bg-blue-600'>
              <span className='flex items-center gap-2'><Settings />Settings</span>
            </div>
          </Link>
          <Link href='/sessions'>
            <div className='flex items-center gap-3 px-3 py-2 rounded-md text-gray-400 hover:bg-gray-800 hover:text-white cursor-pointer transition-colors active:bg-blue-600'>
              <span className='flex items-center gap-2'><Play />Session Replays</span>
            </div>
          </Link>
        </nav>
      </div>
      <div className='border-t border-gray-800 pt-4'>
        {/* <p className='text-white text-sm font-medium'>{user.username}</p> */}
        <p className='text-gray-500 text-xs mb-3'>{user.email}</p>
        <Link href='/api/auth/login'><button className='text-gray-400 hover:text-red-600 text-sm transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer'><LogOut />Logout</button></Link>
      </div>
    </div>
  )
}

export default Sidebar
