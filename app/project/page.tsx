'use client'
import React, { useEffect, useState } from 'react'

interface Project{
  id:number
  apiKey:string
  name:string
  createdAt:string
}

export default function ProjectPage(){
  const [name,setName] = useState<string>('')
  const [showForm,setShowForm] = useState(false);
  const [projects,setProjects] = useState<Project[]>([{name: '',apiKey:'',id:0,createdAt:''}])


  async function handleProject(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const gettoken = localStorage.getItem('token')
    const res = await fetch('https://ai-revenue-guard-backend.onrender.com/create/project',{
      method:'POST',
      headers:{'Content-type':'application/json','Authorization':`Bearer ${gettoken}`},
      body:JSON.stringify({name})
    })
      setShowForm(false)
    
      const data = res.json()
      
  }

  useEffect(() => {
    async function getdata(){
      const gettokenagain = localStorage.getItem('token')
      const resultpro = await fetch('https://ai-revenue-guard-backend.onrender.com/stats',{
        method:'GET',
        headers:{'Content-type':'application/json',
        'Authorization':`Bearer ${gettokenagain}`}
      })
      const datas = await resultpro.json()
      setProjects(datas.project ?? [])
    }
    getdata()
  },[])

  
  return (
    // <div>
    //   <form onSubmit={handleProject}>
    //     <input onChange={e => setName(e.target.value)} type="text" placeholder='Enter Project Name' />
    //     <button>Create Project</button>
    //   </form>
    // </div>
        <div className='p-8 bg-gray-950 min-h-screen text-white'>
      <div className='flex items-center justify-between mb-8'>
        <div>
          <h1 className='text-3xl font-bold'>Projects</h1>
          <p className='text-gray-500 mt-1'>Manage your projects and track frustration events</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className='flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium cursor-pointer '>
          + New Project
        </button>
      </div>

      {showForm && (
        <div className='bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8'>
          <h2 className='text-xl font-semibold mb-1'>Create New Project</h2>
          <p className='text-gray-500 text-sm mb-6'>Add a new project to track frustration events</p>
          <form onSubmit={handleProject} className='flex flex-col gap-4'>
            <div>
              <label className='text-sm font-medium text-white block mb-2'>Project Name</label>
              <input
                onChange={e => setName(e.target.value)}
                type='text'
                placeholder='My Project'
                className='w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white outline-none focus:border-blue-500 transition-colors' required
              />
            </div>
            <div className='flex gap-3'>
              <button type='submit' className='bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition-colors'>
                Create Project
              </button>
              <button type='button' onClick={() => setShowForm(false)} className='bg-gray-800 hover:bg-gray-700 text-white px-5 py-2 rounded-lg font-medium transition-colors'>
                Cancel
              </button>
            </div>
          </form>


         
        </div>
      )}
       {/* <div className='grid grid-cols-2'>
            {projects.map(p => (
              <div key={p.id}>
              <h1 key={p.id}>{p.name}</h1>
              <p>&lt;script src="http://localhost:3000/tracker.js" data-api-key=`{p.apiKey}`&gt;&lt;/script&gt;</p>
              <p></p>
              </div>
            ))}
          </div> */}

          <div className='grid grid-cols gap-2'>
  {projects.map(p => (
    <div key={p.id} className='bg-gray-950 border border-gray-800 rounded-xl p-6 flex flex-col gap-4 w-251'>
      <div className='flex items-start justify-between'>
        <div>
          <h1 className='text-white font-bold text-xl'>{p.name}</h1>
          <p className='text-gray-500 text-sm mt-1'>API Key: {p.apiKey}</p>
        </div>
        <div className='bg-blue-600/20 p-2 rounded-lg'>
          <svg xmlns="http://www.w3.org/2000/svg" className='w-5 h-5 text-blue-400' fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h18M3 12h18M3 17h18" />
          </svg>
        </div>
      </div>

      <div className='flex flex-col gap-2'>
        <div className='flex justify-between text-sm'>
          <span className='text-gray-500'>Created</span>
          <span className='text-white font-medium'>{new Date(p.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      <div className='bg-gray-800 rounded-lg px-4 py-3 tracking-tightest text-gray-400 break-all'>
        {`<script src="https://ai-revenue-guard-backend.onrender.com/tracker.js" data-api-key="${p.apiKey}"></script>`}
      </div>

      {/* <button className='w-full bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2'>
        View Analytics
      </button> */}
    </div>
  ))}
</div>
    </div>
  )
}
