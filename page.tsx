// 'use client'
// // import { init } from 'next/dist/compiled/webpack/webpack'
// import { useParams } from 'next/navigation'
// import React, { useEffect, useRef, useState } from 'react'

// export default function SessionPage(){

//     const [oneid,setOneid] = useState(null)
//     const ref = useRef(null)
//     const iframeRef = useRef(null)
//     // const [sessiondata,setSessionData] = useState('')
//     const [cursorpros,setCurorPros] = useState({x: 0,y:0})
//     const [scrollpros,setScrollPros] = useState({x:0,y:0})
//     const [initialSnap,setInitialSnap] = useState('')
//     const [cursorplace,setCursorPlace] = useState(0)
//     const session = useParams();
//     const [raged,setRaged] = useState(null)
//     const [ragedpos,setRagedPos] = useState({x:0,y:0})
//     // const [scaleX,setScaleX] = useState(0)
//     // const [scaleY,setScaleY] = useState(0)
//     const [rageclicks,setrageClicks] = useState([])
//     // const [timeoutRef] = useRef([])
//         const [activeRagePos, setActiveRagePos] = useState(null)
    
    
//     useEffect(() => {
//         async function getid(){

//     const id = session.id;
//              const getoneid = await fetch(`http://localhost:3001/sessions/single/${id}`,{
//                 method:'GET',
//                 headers:{'Content-type':'application/json'}
//              })
//              const data = await getoneid.json()
//              setOneid(data.data.onesessionId)
//               setInitialSnap(data.data.initialSnapget.recoveryEmailContent)
//               setRaged(data.data.initialSnapget.eventType)
//               setRagedPos({x:data.data.initialSnapget.x,y:data.data.initialSnapget.y})
//             //   setrageClicks(data.data.initialSnapget)
//              console.log(initialSnap)
//              console.log(data.data.initialSnapget)
//             //  setSessionData(data)
//             setCursorPlace(400/1396)
//             console.log("Initianlk DB wudth",cursorplace)
//              console.log(data)
//              console.log("Mouse Events: ",data.data.onesessionId.mouseEvents[0].x)
//              console.log(ragedpos)

//              const rageevents = data.data.onesessionId.mouseEvents.filter(m => m.type === 'rage_clicked')
// setrageClicks(rageevents)
// console.log("rage filter result:", rageevents)
// console.log("rage filter length:", rageevents.length)

//             //  setrageClicks(rageevents)
// console.log("FULL MOUSE EVENTS:", data.data.onesessionId.mouseEvents)
// console.log("initialSnapget full:", data.data.initialSnapget)
//             }
//             getid()
       
//     },[])
    
//        useEffect(() => {
//         if(!oneid) return
//         oneid.mouseEvents.forEach(o => {
//             setTimeout(() => {
//                 setCurorPros({x:o.x,y:o.y})

//                 if(o.eventType==="rage_clicked"){
//                     setActiveRagePos({x:o.x,y:o.y})
//                 }
//                 setTimeout(() => {
//                     setActiveRagePos(null)
//                 },1000)
                
//             },o.timestampmouse - oneid.mouseEvents[0].timestampmouse)
//             // timeoutRef.current()
//         });
//         if(!oneid) return <div>Replaying Please Wait......</div>
//        },[oneid])

   
      

//        useEffect(() => {
//         if(!oneid) return 
//         oneid.scrollEvents.forEach(s => {
//             if(!oneid.scrollEvents[0]) return 
//             setTimeout(() => {
//                 ref.current.scrollTop = s.scrollYData
//                 setScrollPros({x:s.scrollXData,y:s.scrollYData})
              

//             },s.ScrollTimeStamp - oneid.scrollEvents[0].ScrollTimeStamp)
            
//         });
//         if(!oneid) return <div>Replaying Scrolling Data Please Wait.....</div>
//        },[oneid])

//        useEffect(() => {
//            if(!iframeRef.current || !initialSnap) return 
//              iframeRef.current.contentDocument.write(initialSnap)
  
//        },[initialSnap])




//      if(!oneid) return <div>Loading...</div>


//     return(
//         <div className='absolute'>
//              {/* <h3>{oneid.id}</h3> */}

// <div className='text-center justify-center'>Cursor Places: {cursorpros.x},{cursorpros.y}</div>

//              <div className='w-full h-fit bg-slate-800 overflow-y-scroll relative' ref={ref}>
//                 <div>
// {/* 
//                  <div className='bg-white w-6 h-6 rounded-full' style={{position:'absolute',left:cursorpros.x,top:cursorpros.y}}>
                    
//                 </div> */}

// {/* 
// <img src="D:\ai-revenue-guard saas\frontend\ai-revenue-guard-frontend\public\click.png" alt="Cursor" className='text-white w-20 h-20'  />
//              */}

//              {/* <img src="https://cdn-icons-png.flaticon.com/128/2767/2767163.png" alt="" className='w-7 h-7' style={{position:'absolute',left:cursorplace*cursorpros.x,top:cursorplace*cursorpros.y}} /> */}
//              <img src="https://cdn-icons-png.flaticon.com/128/8369/8369109.png" alt="" className='w-7 h-7' style={{position:'absolute',left:cursorplace*cursorpros.x,top:cursorplace*cursorpros.y}} />
//              {/* <img src="https://assets-v2.lottiefiles.com/a/a3f78f04-1152-11ee-aa36-b3416afe72fb/0tRr8Xj6Tl.gif" alt="" className='w-7 h-7 mix-blend-multiply' style={{position:'absolute',left:cursorplace*cursorpros.x,top:cursorplace*cursorpros.y}} /> */}
//              {/* <div className='bg-red-500 w-5 h-5 rounded-full' style={{position:'absolute',left:cursorplace*cursorpros.x,top:cursorplace*cursorpros.y}}></div> */}
             

// {/* {raged==="rage_clicked" && ragedpos &&  (
//     <div className='bg-red-800 absolute' style={{left:(cursorplace*ragedpos.x),top:(cursorplace*ragedpos.y),zIndex:1000}}>
//         <div className='absolute w-7 h-7 border-4 border-red-700 rounded-full animate-ping'></div>
//     </div>
// )} */}


// {/* {raged==="rage_clicked" && ragedpos &&  (
//     <div className='absolute' style={{left:`${cursorplace*ragedpos.x}px`,top:`${cursorplace*ragedpos.y}px`, zIndex: 1000}}>
//         <div className='absolute w-7 h-7 border-4 border-red-700 rounded-full animate-ping bg-red-500/15'></div>
//     </div>
// )} */}


//         {activeRagePos && (
//                     <div 
//                         className='absolute pointer-events-none' 
//                         style={{
//                             left: `${cursorplace * activeRagePos.x}px`, 
//                             top: `${cursorplace * activeRagePos.y}px`, 
//                             zIndex: 1000
//                         }}
//                     >
//                         <div className='w-8 h-8 border-4 border-red-600 rounded-full animate-ping bg-red-600/30' />
//                     </div>
//                 )}

// {/* FIXED MAP CONTAINER LOGIC */}
// {/* {rageclicks.map((click, index) => {
//     // Determine the layout width calculation safely inline
//     const scaleFactor = 400 / 1396;
    
//     return (
//         <div 
//             key={`static-rage-${index}`} 
//             className='absolute' 
//             style={{
//                 left: `${scaleFactor * click.x}px`, 
//                 top: `${scaleFactor * click.y}px`,
//                 transform: 'translate(-50%, -50%)',
//                 zIndex: 2000 // Forces elements above iframe viewport canvas context
//             }}
//         >
//             <div className='absolute w-8 h-8 border-4 border-red-600 rounded-full animate-ping bg-red-500/20'></div>
//             <div className='w-2 h-2 bg-red-600 rounded-full shadow-md' />
//         </div>
//     );
// })} */}

// {/* {rageclicks.map((r, i) => (
//     <div key={i} className='absolute' style={{left: cursorplace * r.x, top: cursorplace * r.y}}>
//         <div className='absolute w-7 h-7 border-4 border-red-700 rounded-full animate-ping'></div>
//     </div>
// ))} */}


//              {/* <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quasi non suscipit vel cupiditate magnam doloribus nobis minima quos itaque architecto totam possimus distinctio, numquam tempora perspiciatis fuga ipsa vitae! Illo debitis minus, delectus dolore ipsam nam libero at cum maiores, aut neque cumque dicta blanditiis tempora itaque, facere maxime! Fuga eos velit aut assumenda numquam inventore tempore. Possimus perferendis sequi ut placeat alias, obcaecati voluptatem distinctio eius. Libero provident laboriosam est odio molestiae voluptates distinctio repellendus totam quos praesentium tempore, sunt nemo recusandae officiis enim. Eum perspiciatis tenetur consequatur. Voluptatem maxime distinctio sed alias sunt, iste veniam voluptate cum. Eveniet quia, distinctio laborum voluptate enim veniam sint expedita, dolorum unde illo tempore, ducimus nihil asperiores modi. Deserunt autem quos molestiae asperiores nobis minus, cum dolore ipsum temporibus consequuntur veniam facilis distinctio adipisci voluptates corporis ducimus possimus optio ab! Explicabo minima molestiae architecto esse maxime deserunt at voluptatibus, dolorum perferendis aliquid. Odit magni officia adipisci excepturi a placeat quam doloremque sequi dolorem ullam natus asperiores maxime, delectus autem laboriosam eveniet nam ipsum ratione, dolore ducimus quidem repudiandae tempora! Impedit ducimus unde atque voluptatum ratione maiores quas facere similique, hic aliquam facilis voluptas. Praesentium eum nisi repellendus quos, dolor esse iusto non ipsum dolorum aut. Incidunt, a. Quidem animi debitis maxime. Aliquid soluta quidem exercitationem minus optio nostrum veritatis laudantium nihil laboriosam! Quae cupiditate mollitia nemo ab illum odit, ducimus officia odio, ipsa voluptates suscipit. Delectus nulla quas recusandae laborum dolorum in a itaque aspernatur ipsum. Et commodi eius minima recusandae error, quidem doloremque harum ea quam rem id soluta exercitationem odio explicabo, suscipit cupiditate unde saepe adipisci iure debitis! Ducimus ex totam expedita corrupti esse minima placeat eos veniam corporis sint odit distinctio nulla necessitatibus, provident consequuntur saepe suscipit consequatur ea dolor cumque a sequi ipsa! Soluta tempore expedita delectus voluptatibus numquam sapiente? Nobis quia quod reprehenderit quas ratione cumque explicabo eveniet sint sequi consequatur praesentium, dolorem ut voluptatem minus facere fugit impedit fugiat velit optio laborum molestiae possimus labore? Perspiciatis tempore officiis numquam temporibus recusandae exercitationem quisquam, optio molestiae, eligendi accusantium ipsam, est voluptatibus explicabo saepe quam! Laborum id porro, explicabo esse fugiat nostrum beatae exercitationem accusamus, ex dignissimos omnis saepe totam impedit, unde at. Necessitatibus, repudiandae dolore, vitae adipisci facilis eligendi reprehenderit velit quod a cupiditate laboriosam cum nobis! Tempora, esse ipsa? Tempore voluptate corporis ab quae. Labore, deserunt. Illo blanditiis aliquid natus repellat ad eos facilis molestiae rem explicabo et consequuntur iusto impedit delectus inventore aperiam nihil ipsam, nisi reiciendis vitae deleniti doloremque eum? Animi consequatur numquam quam molestias omnis, voluptatem laboriosam, sapiente eligendi fugit quod vero accusamus rerum aut modi tempora totam architecto impedit dolore. Incidunt sint dicta illum odit repudiandae iusto quo, dolore ex, molestiae animi explicabo quod dolorum aperiam minus suscipit consequatur accusamus perferendis, neque expedita! Quae facilis, recusandae libero dolor esse odit magnam, nulla illum delectus officia vitae quis laborum ipsa accusantium quaerat. Ducimus maiores, rem vero beatae, hic odio neque voluptates, illo est quisquam ex culpa assumenda corrupti explicabo delectus sed? Velit consequuntur deleniti provident quo commodi pariatur debitis cum reprehenderit voluptatum tempora, error delectus et necessitatibus, odio autem sit asperiores. Dolore, dicta? Deserunt quas ducimus debitis aliquid quis, eos aspernatur incidunt sequi veniam necessitatibus quidem rem ut suscipit molestiae magni tenetur! Et voluptatibus pariatur eum delectus dolores laudantium dolor ratione neque, reiciendis ipsam adipisci deserunt quidem suscipit! Fuga iste, reiciendis delectus ex illum quia voluptatibus placeat repellendus corrupti deserunt? Ipsum consectetur quam itaque iusto commodi rerum aliquam! At, animi aliquid porro delectus explicabo sequi ullam minima, commodi maiores cum quo impedit! Aliquid doloribus harum accusantium temporibus tenetur iusto nisi cum veniam obcaecati!</p> */}
        
       


  
//                 </div>
//      <div className='w-full h-full  rounded-full bg-white border-0 '>
//              <iframe ref={iframeRef} frameborder="100" className='w-310 h-200'></iframe>
//         </div>
//              </div>
              

    
//         </div>
//     )
// }