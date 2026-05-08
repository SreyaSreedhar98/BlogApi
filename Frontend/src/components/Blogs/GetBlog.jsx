import React, { useEffect, useState } from 'react'
import { getdata } from '../../Api/api'

const GetBlog = () => {
 const [data, setdata]  = useState([])

 useEffect(()=>{


    const fetchdata= async()=>{
        const res= await getdata()
        setdata(res.data)
    }
    fetchdata()
 },[])
  return (
    <>GetBlog
        {
data.map((i,index)=>(
    <div key={index}>
        <h1>{i.title}</h1>
                <p>{i.description}</p>

        <span>{i.author}</span>

    </div>
))
        }
    </>
  )
}

export default GetBlog