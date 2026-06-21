'use client'
import React, { useEffect, useState } from 'react'
import { Mail } from 'lucide-react'
import { Webhook } from 'lucide-react'

export default function Setting(){
   const [Webhookurl,setWebhook] = useState('')
   const [domainurl,setdomainurl] = useState('')
   const [jiraemail,setjiraemail] = useState('')
  const [email,setEmail] = useState('')

     async function handlewebhook(e:React.FormEvent<HTMLFormElement>){
      e.preventDefault()
      const gettoken = localStorage.getItem('token')
      const res = await fetch('https://ai-revenue-guard-production-e990.up.railway.app/slackwebhook',{
        method:'POST',
        headers:{'Content-type':'application/json','Authorization':`Bearer ${gettoken}`},
        body:JSON.stringify({Webhookurl})
      })
      const data = await res.json()
      setWebhook(data)
      
    }
  useEffect(() => {
    async function getusermail(){
      const getToken = localStorage.getItem('token')
      const res = await fetch('https://ai-revenue-guard-production-e990.up.railway.app/stats',{
        method:'GET',
        headers:{'Content-type':'application/json','Authorization':`Bearer ${getToken}`}
      })
      const data = await res.json()
      console.log(data)
      if(data.user) setEmail(data.user.email)
    }
  getusermail()
  },[])
  

  return (
    <div className='bg-gray-950 w-120 flex ml-85 mt-30 h-80 p-8 rounded-xl'>
      <form onSubmit={handlewebhook} method='post'>
        {/* <h2 className='text-left text-2xl tracking-tighter font-medium'>Integrations & Notifications</h2> */}
        {/* <p>Configure your Slack and email alert preferences</p> */}
        {/* <Webhook /> */}
        <h3 className='text-3xl text-center font-bold'>Slack Webhook URL</h3>
        {/* <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique aliquid, necessitatibus recusandae, veritatis facere sint fuga, nulla est ducimus accusantium ipsam a sed aut voluptas autem? Totam possimus aut ipsam eos exercitationem ad itaque voluptatibus doloribus, veniam, consequuntur corrupti ab!</p> */}
        <input type="url" placeholder='Enter Slack Webhook URL' onChange={e => setWebhook(e.target.value)} className='outline-none w-90 mt-5 bg-gray-800 border ml-5 border-gray-700 rounded-lg px-4 py-2 text-white outline-none focus:border-blue-500 transition-colors' required/><br />
        <button className='w-90 mt-5 ml-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition-colors' type='submit'>Save URL</button>
            <div>
        {/* <hr className='bg-white w-50 mt-5' /> */}
        {/* <Mail /><h3>Email Notifications</h3> */}
        {/* <p>{email}</p><div className='bg-green-700 border border-green-600 w-10 h-10'>🟢 Active</div> */}
        {/* <p>Gemini AI will send Summarized detection Reports to your email Automatically.</p> */}
        {/* <div><h3>Email Alerts</h3></div> */}
      </div>
      </form>
  


      {/* <h2>{Webhookurl}</h2> */}
    </div>
  )
}
