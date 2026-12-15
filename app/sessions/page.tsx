// 'use client'
// import Link from 'next/link'
// import React, { useEffect, useState } from 'react'


// export default function Session(){
//     // const [projectId,setProjectId] = useState('')
//     const [sessions,setSessions] = useState<any[]>([])

//     useEffect(() => {
//             async function getdata(){
//                 const gettoken = localStorage.getItem('token')
//           const ProjectIdGet = await fetch('https://ai-revenue-guard-backend.onrender.com/stats',{
//         method:'get',
//         headers:{'Content-type':'application/json','Authorization':`Bearer ${gettoken}`},
//     })

//     const data =  await ProjectIdGet.json()
//     console.log(data)
//     const projectId = data.project[0].id;
    

//       const sessionsRes = await fetch(`https://ai-revenue-guard-backend.onrender.com/sessions/${projectId}`,{
//         method:'GET',
//         headers:{'Content-type':'application/json'}
//     })
//     const sessiondata = await sessionsRes.json()
//     setSessions(sessiondata.data.sessions)
//     console.log(sessiondata)

//     }
//     getdata()


  
    

//     },[])

  

 

//     return(
//         <div>
//             <nav className='sticky'>
//             <h1 className='text-2xl ml-5'>Sessions Replays</h1>
//             <p className='ml-5 tracking-tight text-gray-400 gap-4 mt-1'>Recorded user Session's ——— mouse movements,clicks & scrolls events</p>
//             </nav>
//             <div></div>
//             <div className='w-200 ml-50 h-auto bg-slate-900 rounded-lg mt-5 text-center'>  
//             {sessions.map(s => (
//                 <Link href={`/sessions/${s.id}`}>
//                 <div key={s.id} className='flex gap-60 p-3 hover:bg-slate-800 hover:cursor-pointer'>
//                 <h2>{s.sessionId}</h2>
//                 <h2> {s.projectId}</h2>
//                 <button className=' p-2 rounded-lg hover:cursor-pointer hover:bg-blue-700 transition-colors duration-200'>Watch Replay</button>
                
//             </div>
//             </Link>
        
//             ))}
        
 

'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'

export default function Session() {
  const [sessions, setSessions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function getdata() {
      try {
        const gettoken = localStorage.getItem('token')

        if (!gettoken) {
          throw new Error('Authentication token missing')
        }

        // Fetch projects
        const ProjectIdGet = await fetch(
          'https://ai-revenue-guard-backend.onrender.com/stats',
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${gettoken}`
            }
          }
        )

        const data = await ProjectIdGet.json()

        console.log('PROJECT RESPONSE:', data)

        if (!ProjectIdGet.ok) {
          throw new Error('Failed to fetch projects')
        }

        const projectId = data.project?.[0]?.id

        if (!projectId) {
          throw new Error('No project ID found')
        }

        console.log('SELECTED PROJECT ID:', projectId)

        // Fetch sessions
        const sessionsRes = await fetch(
          `https://ai-revenue-guard-backend.onrender.com/sessions/${projectId}`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${gettoken}`
            }
          }
        )

        const sessiondata = await sessionsRes.json()

        console.log('SESSIONS API RESPONSE:', sessiondata)

        if (!sessionsRes.ok) {
          throw new Error('Failed to fetch sessions')
        }

        const fetchedSessions =
          sessiondata.data?.sessions ??
          sessiondata.sessions ??
          (Array.isArray(sessiondata.data) ? sessiondata.data : [])

        console.log('FINAL SESSIONS:', fetchedSessions)

        if (!Array.isArray(fetchedSessions)) {
          throw new Error('Sessions response is not an array')
        }

        setSessions(fetchedSessions)

      } catch (err: any) {
        console.error('SESSION ERROR:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    getdata()
  }, [])

  return (
    <div className="min-h-screen p-6 text-white">

      <nav>
        <h1 className="text-2xl">Session Replays</h1>
        <p className="mt-1 text-gray-400">
          Recorded user sessions — mouse movements, clicks and scroll events
        </p>
      </nav>

      <div className="mx-auto mt-6 w-full max-w-5xl overflow-hidden rounded-lg bg-slate-900">

        {loading && (
          <p className="p-6 text-center text-gray-400">
            Loading sessions...
          </p>
        )}

        {error && (
          <p className="p-6 text-center text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && sessions.length === 0 && (
          <p className="p-6 text-center text-gray-400">
            No sessions recorded yet.
          </p>
        )}

        {sessions.map((s) => (
          <Link
            key={s.id}
            href={`/sessions/${s.id}`}
            className="flex items-center justify-between gap-4 border-b border-slate-800 p-4 hover:bg-slate-800"
          >
            <span className="truncate">{s.sessionId}</span>
            <span className="text-gray-400">{s.projectId}</span>
            <span className="rounded-lg bg-blue-600 px-4 py-2">
              Watch Replay →
            </span>
          </Link>
        ))}

      </div>
    </div>
  )
}
//     </div>
//   </div>
// );
// }
