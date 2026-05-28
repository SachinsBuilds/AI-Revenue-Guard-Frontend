// "use client"
// import { useRef, useState } from 'react'
// import Link from 'next/link';

// interface TimeStamp{
//     now:number
// }

// const Page = () => {
//     const [click, setClick] = useState(0);
//     const [detectmessage,setMessage] = useState("Pending")
//     const [analyzed,setAnalyzed] = useState("Pending")
//     const [teammess,setTeam] = useState("Pending")
//     const [usermessage,setUserMess] = useState("Pending")
//     const [buttonmess,setButton] = useState(false)


//     const timestamps = useRef([])
    
//     function clickshandle() {
//         setClick(prev => prev + 1);
//         const nows = Date.now()


//         timestamps.current.push(nows)

//         timestamps.current = timestamps.current.filter(t => nows - t < 2000)


//         if(timestamps.current.length >= 3){
//             setMessage("Completed")
//             setClick(0)
//             setTimeout(() => {
//                 setAnalyzed("Completed")
//             },500)
//             setTimeout(() => {
//                 setTeam("Completed")
//             },1000)
            
//             setTimeout(() => {
//                 setUserMess("Completed")
//             },1500)

//             setButton(true)

//             // fetch('/api/send-email',{method: 'POST'})
           
//         }


        

//     }
//   return (
//     <div className='grid grid-cols-2 gap-2 p-6'>
//         <section className='flex flex-col gap-4'>
//             {/* <button className='flex items-center gap-1 text-sm text-zinc-400 hover:text-white w-fit transition-all'><Link href="/dashboard">← back to dashboard</Link></button> */}
//         <h2 className='text-3xl font-bold'>Rage Click Detection Demo</h2>
//         <p className=' text-zinc-400'>Click the broken button rapidly to trigger detection</p>
//         <div className=' bg-neutral-900 rounded-xl p-6 flex flex-col gap-4'>
//             <h4 className='text-lg font-semibold'>Try the Demo</h4>
//             <div className='bg-neutral-800 rounded-lg p-4'>
//                 <p className='text-sm text-zinc-400'>Clicks (last 1 second)</p>
//                 <h2 className='text-5xl text-red-500 mt-1 font-bold'>{timestamps.current.length}</h2>
//             </div>
//             <button  onClick={clickshandle} disabled={buttonmess} className={`w-full py-4 rounded-lg font-semibold text-base transition-all ${buttonmess ? 'bg-neutral-700 text-zinc-500 cursor-not-allowed' : 'bg-red-500 hover:bg-red-600 text-white cursor-pointer'}`}>{buttonmess ? "Button Disabled - Anomaly Detected" : "Click Me (Broken Button)"}</button>
//         </div>
//         </section>

//         <section className='flex flex-col gap-3 mt-14'>
            
//                 <h2 className='text-lg font-semibold'>Response Sequence</h2>
//                 {[
//                     {icon: '🔍',label:'Detected', state:detectmessage},
//                     {icon: '⚙️',label:'Analyzed', state:analyzed},
//                     {icon: '🚨',label:'Team Alerted', state:teammess},
//                     {icon: '📧',label:'User Emailed', state:usermessage},


//                 ].map(({icon,label,state}) => (
//                     <div key={label} className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${state==='Completed' ? 'bg-green-950 border-green-700': 'bg-neutral-900 border-neutral-700'}`}>
//                         <span className='text-2xl'>{icon}</span>
//                         <div>
//                             <p className='font-semibold text-sm'>{label}</p>
//                             <p className={`text-xs mt-0.5 ${state==="Completed" ? 'text-green-400':'text-zinc-500'}`}>{state}</p>
//                         </div>
//                     </div>
//                 ))}
             
//         </section>


//     </div>

//   )
// }

// export default Page




import React from 'react'

const page = () => {
  return (
    <div>page</div>
  )
}

export default page