import React from 'react'
import { useLoaderData } from 'react-router-dom'
function Github() {
    const data =useLoaderData()
  return (
    <div  className='bg-yellow-600 text-white text-3xl p-4 text-center'>
      Github followers: {data.followers}
      <img src={data.avatar_url} alt="Git picture" width={300} />
    </div>
  )
}

export default Github

export const githubInfo=async ()=>{
  const response= await  fetch(`https://api.github.com/UsmanMahmood-services`)
  return response.json()
}
