'use client'
// import { init } from 'next/dist/compiled/webpack/webpack'
import { useParams } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import { Hash, Move } from 'lucide-react'
import { Activity } from 'lucide-react';
import { Clock } from 'lucide-react';
import { Link } from 'lucide-react';
import { MoveLeftIcon } from 'lucide-react';


interface MouseEventItem{
    x:number;
    y:number;
    timestampmouse:number;
}

interface ScrollEventItem{
    scrollXData:number;
    scrollYData:number;
    ScrollTimeStamp:number;
}
interface SessionData{
    mouseEvents:MouseEventItem[];
    scrollEvents:ScrollEventItem[];
}

export default function SessionPage(){

    const [oneid,setOneid] = useState<SessionData | null>(null)
    const ref = useRef<HTMLDivElement | null>(null)
    const iframeRef = useRef<HTMLIFrameElement | null>(null)
    const [offsetX, setOffsetX] = useState(0)
    // const [sessiondata,setSessionData] = useState('')
    const [cursorpros,setCurorPros] = useState({x: 0,y:0})
    const [scrollpros,setScrollPros] = useState({x:0,y:0})
    const [initialSnap,setInitialSnap] = useState('')
    const [cursorplace,setCursorPlace] = useState(0);
    // const [rageded,setRaged] = useState(null);
    // const [isRaging,setRaging] = useState(false)
    // const [ragedpos,setragedpos]  = useState({x:0,y:0})
    const [ragedpos,setRagePos] = useState<any[]>([])
    const [sessionId,setSessionId] = useState('')
    const [source,setSource] = useState('')
    const session = useParams();
   
    
    
    useEffect(() => {
        async function getid(){

    const id = session.id;
             const getoneid = await fetch(`https://ai-revenue-guard-production-e120.up.railway.app/sessions/single/${id}`,{
                method:'GET',
                headers:{'Content-type':'application/json'}
             })
            //  const getragemovement = await fetch(`http://localhost:3001/rage-event`,{
            //     method:'GET',
            //     headers:{'Content-type':'application/json',}
            //  })

            //  console.log("Rage Movements: ",getragemovement)
             const data = await getoneid.json()
            // const data2 = await getragemovement.json()
            //  console.log(data2.data.clickEvents)
             setOneid(data.data.onesessionId)
             //   setRaged(data.data.initialSnapget.eventType)
             //   setRagedPos({x:data.data.initialSnapget.x,y:data.data.initialSnapget.y})
             //   setrageClicks(data.data.initialSnapget)
             console.log(initialSnap)
             console.log(data.data.initialSnapget)
             //  setSessionData(data)
            //  setCursorPlace(400/1396)
            setCursorPlace(1240/1396)
             setSessionId(data.data.initialSnapget.sessionId)
             setSource(data.data.initialSnapget.url)
             console.log("Initianlk DB wudth",cursorplace)
             console.log(data)
             console.log("Mouse Events: ",data.data.onesessionId.mouseEvents[0].x)
             
             if(data.data.initialSnapget){

                 setInitialSnap(data.data.initialSnapget.recoveryEmailContent)
             const rageeventsget = data.data.initialSnapget.geminiAnalysis;
             setRagePos(rageeventsget)
             }else{
                console.log("Sorry For Inconvinience")
             }
            
            //  console.log(ragedpos)
            // const raged = data.data.initialSnapget;
            // if(raged.eventType==="rage_clicked"){
            //     setRaged(raged.eventType)
            //     const ragedpostsetX = data.data.onesessionId.mouseEvents[0].x;
            //     const ragedpostsetY = data.data.onesessionId.mouseEvents[0].y;
            //     console.log("Rage Events Something X: ",ragedpostsetX)
            //     console.log("Rage Events Something Y: ",ragedpostsetY)
            //     if(rageded==="rage_click"){
            //         setragedpos({x:ragedpostsetX,y:ragedpostsetY})
            //     }
            //     console.log("position of Raging: ",ragedpos)
                

            // }
            // console.log(raged)


            }
            getid()
       
    },[])
    
       useEffect(() => {
        if(!oneid) return
        // const timeouts = []
        oneid.mouseEvents.forEach(o => {
            setTimeout(() => {
                setCurorPros({x:o.x,y:o.y})

                
               
            },o.timestampmouse - oneid.mouseEvents[0].timestampmouse)
            // timeoutRef.current()
        });
        if(!oneid) return
       },[oneid])

   
      

       useEffect(() => {
        if(!oneid) return 
        oneid.scrollEvents.forEach(s => {
            if(!oneid.scrollEvents[0]) return 
            setTimeout(() => {
                if(ref.current){

                    ref.current.scrollTop = s.scrollYData
                }
                setScrollPros({x:s.scrollXData,y:s.scrollYData})
              

            },s.ScrollTimeStamp - oneid.scrollEvents[0].ScrollTimeStamp)
            
        });
        if(!oneid) return 
       },[oneid])

       useEffect(() => {
           if(!iframeRef.current || !initialSnap) return 
             iframeRef.current.contentDocument?.write(initialSnap)
             
  
       },[initialSnap])

       useEffect(() => {
        if(!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        setOffsetX(rect.left)

       },[initialSnap])


     if(!oneid) return <div>Loading...</div>


    return(
        <div className='absolute'>

{/* <div className='text-center justify-center'>Cursor Places: {cursorpros.x},{cursorpros.y} || {ragedpos.x},{ragedpos.y}</div> */}

<div className='w-305 rounded-xl ml-5 mt-3 h-20 bg-zinc-900 border border-gray-600 shadow-white text-white flex flex-row items-center gap-50 p-12 text-xl'>
   <div className='flex items-center gap-2 -mt-10 tracking-tight font-medium text-2xl text-gray-400'>
    <Hash />
    <div className='flex flex-col'>
    <p className='tracking-tight font-medium text-sm text-gray-400 mt-6'>Session ID</p>
    <h3 className='text-white items-center text-xl'>{sessionId}</h3>
    </div>
    </div>
     {/* <div className='flex items-center gap-2 -mt-10 tracking-tight font-medium text-sm text-gray-400 '>
        <Activity />
        <div className='flex flex-col'>
        <p className='tracking-tight font-medium text-sm text-gray-400 mt-6'>Total Events</p>
        <h3 className='text-white items-center text-xl'>30</h3>
        </div>
        </div> */}
    <div className='flex items-center gap-2 -mt-10 tracking-tight font-medium text-sm text-gray-400 '>
        <Clock />
        <div className='flex flex-col'>
        <p className='tracking-tight font-medium text-sm text-gray-400 mt-6'>Cursor Position</p>
        <h3 className='text-white items-center text-xl'>x:{cursorpros.x} y: {cursorpros.y}</h3>
        </div>
        </div> 
     <div className='flex items-center gap-2 -mt-10 tracking-tight font-medium text-sm text-gray-400 '>
        <Link />
        <div className='flex flex-col'>
        <p className='tracking-tight font-medium text-sm text-gray-400 mt-6'>Source URL</p>
        <h3 className='items-center text-xl tracking-tighter'>{source}</h3>
        </div>
        </div>

</div>

             <div className='w-full h-fit overflow-y-scroll relative mt-5' ref={ref}>
                <div>
     <img src="https://cdn-icons-png.flaticon.com/128/8369/8369109.png" alt="" className='w-7 h-7' style={{position:'absolute',left:cursorpros.x * cursorplace + 20,top:cursorpros.y * cursorplace}} />
  

{ragedpos.map((pos,index) => (
    <div key={index} className='absolute' style={{left:pos.x * cursorplace + 20 ,top:pos.y * cursorplace}}>
        <div className='absolute w-7 h-7 border-4 border-red-700 animate-ping rounded-full'></div>
    </div>
))}



{/* {isRaging && cursorpros && ragedpos && (
    <div className='absolute fixed' style={{left:cursorpros*ragedpos.x,top:cursorpros*ragedpos.y}}>
        <div className='absolute w-7 h-7 border-4 border-red-700 animate-ping rounded-full'></div>

    </div>

)} */}
  
                </div>
     {/* <div className='w-full h-full  rounded-full bg-white border-0 '> */}
     <div className='w-305 h-150 ml-5'>
             <iframe ref={iframeRef} frameBorder="100" className='w-310 h-200 pointer-events-none scroll-none'></iframe>
            

        </div>
             </div>
              

    
        </div>
    )
}
