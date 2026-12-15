'use client'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'


export default function Session(){
    // const [projectId,setProjectId] = useState('')
    const [sessions,setSessions] = useState<any[]>([])

    // useEffect(() => {
    //         async function getdata(){
    //             const gettoken = localStorage.getItem('token')
    //       const ProjectIdGet = await fetch('https://ai-revenue-guard-backend.onrender.com/stats',{
    //     method:'get',
    //     headers:{'Content-type':'application/json','Authorization':`Bearer ${gettoken}`},
    // })

    // const data =  await ProjectIdGet.json()
    // console.log(data)
    // const projectId = data.project[0].id;
    

    //   const sessionsRes = await fetch(`https://ai-revenue-guard-backend.onrender.com/sessions/${projectId}`,{
    //     method:'GET',
    //     headers:{'Content-type':'application/json'}
    // })
    // const sessiondata = await sessionsRes.json()
    // setSessions(sessiondata.data.sessions)
    // console.log(sessiondata)

    // }
    // getdata()


  
    

    // },[])

    useEffect(() => {
  async function getdata() {
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        console.error('Authentication token missing');
        return;
      }

      // Fetch projects
      const projectRes = await fetch(
        'https://ai-revenue-guard-backend.onrender.com/stats',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const projectData = await projectRes.json();

      console.log('PROJECT RESPONSE:', projectData);

      if (!projectRes.ok) {
        throw new Error('Failed to fetch projects');
      }

      const projectId = projectData.project?.[0]?.id;

      if (!projectId) {
        console.error('No project ID found');
        return;
      }

      console.log('SELECTED PROJECT ID:', projectId);

      // Fetch sessions
      const sessionsRes = await fetch(
        `https://ai-revenue-guard-backend.onrender.com/sessions/${projectId}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const sessionData = await sessionsRes.json();

      console.log('SESSIONS RESPONSE:', sessionData);

      if (!sessionsRes.ok) {
        throw new Error('Failed to fetch sessions');
      }

      const fetchedSessions = sessionData.data?.sessions;

      console.log('FETCHED SESSIONS:', fetchedSessions);

      setSessions(Array.isArray(fetchedSessions) ? fetchedSessions : []);

    } catch (error) {
      console.error('SESSION FETCH ERROR:', error);
    }
  }

  getdata();
}, []);

 

    // return(
    //     // <div>
    //     //     <nav className='sticky'>
    //     //     <h1 className='text-2xl ml-5'>Sessions Replays</h1>
    //     //     <p className='ml-5 tracking-tight text-gray-400 gap-4 mt-1'>Recorded user Session's ——— mouse movements,clicks & scrolls events</p>
    //     //     </nav>
    //     //     <div></div>
    //     //     <div className='w-200 ml-50 h-auto bg-slate-900 rounded-lg mt-5 text-center'>  
    //     //     {sessions.map(s => (
    //     //         <Link href={`/sessions/${s.id}`}>
    //     //         <div key={s.id} className='flex gap-60 p-3 hover:bg-slate-800 hover:cursor-pointer'>
    //     //         <h2>{s.sessionId}</h2>
    //     //         <h2> {s.projectId}</h2>
    //     //         <button className=' p-2 rounded-lg hover:cursor-pointer hover:bg-blue-700 transition-colors duration-200'>Watch Replay</button>
                
    //     //     </div>
    //     //     </Link>
        
    //         ))}
    //         </div>
    //     </div>
    // )

    return (
  <div className="min-h-screen w-full p-6 text-white">

    <nav className="mb-8">
      <h1 className="text-3xl font-semibold tracking-tight">
        Session Replays
      </h1>

      <p className="mt-2 text-sm text-gray-400">
        Recorded user sessions — mouse movements, clicks & scroll events
      </p>
    </nav>

    <div className="w-full max-w-5xl mx-auto overflow-hidden rounded-xl border border-slate-700 bg-slate-900">

      <div className="grid grid-cols-3 gap-4 border-b border-slate-700 bg-slate-800 px-6 py-4 text-sm font-medium text-gray-400">
        <span>Session ID</span>
        <span>Project ID</span>
        <span className="text-right">Action</span>
      </div>

      {sessions.length > 0 ? (
        sessions.map((s) => (
          <Link
            key={s.id}
            href={`/sessions/${s.id}`}
            className="grid grid-cols-3 items-center gap-4 border-b border-slate-800 px-6 py-5 transition-colors hover:bg-slate-800"
          >
            <span className="truncate text-sm font-medium">
              {s.sessionId}
            </span>

            <span className="text-sm text-gray-400">
              {s.projectId}
            </span>

            <span className="text-right">
              <span className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium transition-colors hover:bg-blue-500">
                Watch Replay →
              </span>
            </span>
          </Link>
        ))
      ) : (
        <div className="px-6 py-12 text-center">
          <h2 className="text-lg font-medium text-gray-300">
            No sessions recorded yet
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Sessions will appear here when your tracker records user activity.
          </p>
        </div>
      )}

    </div>
  </div>
);
}
