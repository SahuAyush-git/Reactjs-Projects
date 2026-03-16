import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () =>{
const [userData,setUserData]= useState({});

const [index, setIndex]=useState(1)



  const getData= async()=>{

    const response = await axios.get(` https://picsum.photos/v2/list?page=${index}&limit=20 `)
      setUserData(response.data)
      
      


  }

  useEffect(function() {
getData()
},[index]
)


   let printUserdata=<h3 className="text-olive-500 text-xl text-bold top-1/2 left-1/2 absolute">Loading</h3>


if(userData.length>0)
{
  printUserdata=userData.map(function(elem,idx){
    return <div key={idx}>
    <a href={elem.url}>
  <div className="h-40 w-44 bg-white">
      <img className="h-full object-cover"  src={elem.download_url} alt="" />
    </div>
    <h3>{elem.author}</h3>
  
</a>
  </div>
  })
}


  
  return (
    <div className="bg-black h-screen overflow-auto text-white">


<h1 className="fixed bg-amber-300 text-5xl rounded-50%">{index}</h1>
<div className="flex flex-wrap gap-5">{printUserdata}</div>


<div className="flex justify-center gap-5  items-center p-5 ">
  <button onClick={()=>{
    if(index>1){
      setIndex(index-1)
      setUserData([])
    }
  }} className="bg-purple-500 text-sm rounded cursor-pointer active:scale-95 px-4 py-2">PREV</button>
  
  <button onClick={()=>{
    
      setIndex(index+1)
      setUserData([])
    
  }}
  className="bg-purple-500 text-sm rounded cursor-pointer active:scale-95 px-4 py-2">NEXT</button>
</div>


    </div>





  )

  
}

export default App