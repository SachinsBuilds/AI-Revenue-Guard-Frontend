'use client'
import {useEffect, useState} from 'react'
import {useRouter} from 'next/navigation'


interface Event{
  id:string
  eventType:string
  url:string
  message:string
  status:string
  timestamp:string
}


export default function DashBoard(){
    const [user,setUser] = useState<Event[]>([])
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const [projects, setproject] = useState([])
    const [projectcount,setcount] = useState(0)
    const [eventcount,seteventcount] = useState(0)
    const [deadevent, setdeadevent] = useState(0)
    
    
    useEffect(() => {
        async function getdata(){
          const gettoken = localStorage.getItem('token')
        const res = await fetch('https://ai-revenue-guard-production-e990.up.railway.app/stats',{
      method:'GET',
      headers:{'Content-type':'application/json',
        'Authorization':`Bearer ${gettoken}`
      },
      
    })
    const data = await res.json()
    console.log(data)
    setUser(data.findevents)
    setEmail(data.user)
    setproject(data.project ?? [])
    const events: Event[] = data.findevents
    setcount(events.length)
    const rageevents = events.filter(e => e.eventType === 'rage_clicked')
seteventcount(rageevents.length)
const deadevents = events.filter(e => e.eventType === 'dead_click')
setdeadevent(deadevents.length)

  }
getdata()
    },[])
  

  function ClickData(getdata:Event){
  if(getdata.eventType==="rage_clicked"){
    console.log("Data is of Rage")
  }else if(getdata.eventType==="dead_click"){
    console.log("Dead CLick Data")
  }else{
    console.log("Dont know what data is")
  }
}
// ClickData()

         
  return (

     <div className='p-8 bg-gray-950 min-h-screen text-white'>
      <h1 className='text-3xl font-bold mb-1'>Dashboard</h1>
      <p className='text-gray-500 mb-8'>Real-time Frustration tracking analysis</p>

      <div className='grid grid-cols-4 gap-4 mb-8'>
        <div className='bg-gray-900 rounded-xl p-5 border border-gray-800'>
          <p className='text-gray-400 text-sm mb-2'>Total Events</p>
          <h3 className='text-4xl font-bold'>{projectcount}</h3>
        </div>
        <div className='bg-gray-900 rounded-xl p-5 border border-gray-800'>
          <p className='text-gray-400 text-sm mb-2'>Today</p>
          <h3 className='text-4xl font-bold'>{projectcount}</h3>
        </div>
        <div className='bg-gray-900 rounded-xl p-5 border border-gray-800'>
          <p className='text-gray-400 text-sm mb-2'>Rage Clicks</p>
          <h3 className='text-4xl font-bold'>{eventcount}</h3>
        </div>
        <div className='bg-gray-900 rounded-xl p-5 border border-gray-800'>
          <p className='text-gray-400 text-sm mb-2'>Dead Clicks</p>
          <h3  className='text-4xl font-bold'>{deadevent}</h3>
        
        </div>
      </div>

      <div className='bg-gray-900 rounded-xl border border-gray-800 p-6'>
        <h2 className='text-xl font-semibold mb-1'>Recent Frustration Events</h2>
        <p className='text-gray-500 text-sm mb-6'>Latest Frustration</p>
        <hr className='border-gray-800 mb-6'/>
        <table className='w-full'>
          <thead>
            <tr className='text-gray-500 text-sm border-b border-gray-800'>
              <th className='text-left pb-3 font-medium'>Type</th>
              <th className='text-left pb-3 font-medium'>URL</th>
              <th className='text-left pb-3 font-medium'>Status</th>
              <th className='text-left pb-3 font-medium'>TimeStamp</th>
            </tr>
          </thead>
          <tbody>
            {/* {users.length === 0 ? (
              <tr>
                <td colSpan={4} className='py-8 text-center text-gray-500'>No Events Detected</td>
              </tr>
            ):
            {user.map(u => (
              <tr key={u.id} className='border-b border-gray-800 hover:bg-gray-800/50 transition-colors'>
                <td className='py-4'><span className='px-2 py-1 rounded text-xs bg-red-500/20 text-red-400 border border-red-500/30'>{u.message}</span></td>
                <td className='py-4 text-gray-400 text-sm'>{u.url}</td>
                <td className='py-4'><span className='px-2 py-1 rounded text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30'>{u.status}</span></td>
                <td className='py-4 text-gray-400 text-sm'>{u.timestamp}</td>
              </tr>
            ))} */}

{user.length === 0 ? (
  <tr>
    <td colSpan={4} className='py-8 text-center text-gray-500'>No Events Detected</td>
  </tr>
) : (
  user.map(u => (
    <tr key={u.id} className='border-b border-gray-800 hover:bg-gray-800/50 transition-colors cursor-pointer'>
      <td className='py-4'><span className='px-2 py-1 rounded-full text-xs bg-red-500/20 text-red-400 border border-red-500/30'>{u.message}</span></td>
      <td className='py-4 text-gray-400 text-sm  font-mono'>{u.url}</td>
      <td className='py-4'><span className='px-2 py-1 rounded-full text-xs bg-blue-500/20 text-blue-400 border border-blue-500/30'>{u.status}</span></td>
      <td className='py-4 text-gray-400 text-sm'>{u.timestamp}</td>
    </tr>
  ))
)}
          </tbody>
        </table>
      </div>
    </div>
  
    // <div className='items-start -mt-160 ml-100'>
    //   <h1>Dashboard</h1>
    //   <p>Real-time Frustration tracking analysis</p>

    //   <div className='grid grid-col-4 bg-red-500 '>
    //     <div>
    //       <p>Total Evets</p>
             /* {user.map(u => (
    
  <h3 key={u.id}>{projectcount}</h3>
  
  
))} */
/* <h3>{projectcount}</h3>
<p>Today</p>
<h3>{projectcount}</h3>
<p>Rage Clicks</p>
<h3>{eventcount}</h3>
<p>Project Name</p>
{projects.map(pr => (
  <h3 key={pr.id}>{pr.name}</h3>
))}
        </div>

        <div className='flex flex-col-1'>
          <h2>Recent Frustration Events</h2>
          <p>Latest Frustration</p>
          <hr />
          <table border='1'>
            <th>Type</th>
            <th>URL</th>
            <th>Status</th>
            <th>TimeStamp</th>
            {user.map(u => (
    
  <td key={u.id}>{u.message}</td>
  
  
))}
            {user.map(u => (
    
  <td key={u.id}>{u.url}</td>
  
  
))}
            {user.map(u => (
    
  <td key={u.id}>{u.status}</td>
  
  
))}
            {user.map(u => (
    
  <td key={u.id}>{u.timestamp}</td>
  
  
))}
          </table>
        </div>

      </div>
      <div> */
   /* {projects.map(p => (
    
  <p key={p.id}>{p.name} - <code>{p.apiKey}</code></p>
  
))}
   {user.map(u => (
    
  <p key={u.id}>{u.url}</p>
  
  
))}
   {user.map(u => (
    
  <p key={u.id}>{u.message}</p>
  
  
))} */

// </div>
   
//     </div>
  )

}
