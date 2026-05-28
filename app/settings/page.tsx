'use client'
import React, { useEffect, useState } from 'react'

export default function Setting(){
   const [Webhookurl,setWebhook] = useState('')
   const [domainurl,setdomainurl] = useState('')
   const [jiraemail,setjiraemail] = useState('')
  //  const []

     async function handlewebhook(e:React.FormEvent<HTMLFormElement>){
      e.preventDefault()
      const gettoken = localStorage.getItem('token')
      const res = await fetch('https://ai-revenue-guard-production.up.railway.app/slackwebhook',{
        method:'POST',
        headers:{'Content-type':'application/json','Authorization':`Bearer ${gettoken}`},
        body:JSON.stringify({Webhookurl})
      })
      const data = await res.json()
      setWebhook(data)
      
    }
  

    async function handlejira() {

      
    }

  return (
    <div className='bg-gray-900 w-80 flex ml-120 mt-50 h-50 p-5 rounded-xl'>
      <form onSubmit={handlewebhook} method='post'>
        <h2 className='text-center text-2xl tracking-tighter'>Save your Webhook URL</h2>
        <input type="url" placeholder='Enter Slack Webhook URL' onChange={e => setWebhook(e.target.value)} className='w-full mt-5 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white outline-none focus:border-blue-500 transition-colors' required/><br />
        <button className='w-70 mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition-colors' type='submit'>Save URL</button>
      </form>


      <h2>{Webhookurl}</h2>
    </div>
  )
}
