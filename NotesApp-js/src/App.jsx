import React, { useState } from "react";

const App= () =>{

const[title,SetTitle]=useState([])
const[detail,SetDetail]=useState([])

const[task,SetTask]=useState([])

const SubmitHandler= (e)=> {
e.preventDefault()


const copyTask = [...task];

copyTask.push({task,detail,title})

SetTask(copyTask)

SetTitle('')
SetDetail('')


}


const deleteNote= (idx)=>{
  const copyTask = [...task];


  copyTask.splice(idx,1)
  SetTask(copyTask)


}

return(
  <div className='h-screen bg-black text-white lg:flex'>

  <form 
  onSubmit={(e) => {
    SubmitHandler(e)
  }}
  className='flex flex-col items-start p-20 w-2/5 gap-4 lg:w-1/2 ' >
<h1 className="text-3xl font-bold">Add 
  Notes</h1>
     
      <input type="text" 
placeholder="HEADING"
className="px-4 py-2 w-full rounded outline-0 border border-dotted"
value={title}
onChange={(e)=>{
  SetTitle(e.target.value)
}}
/>


<textarea type="text"
 placeholder="Write Details" 
 className="px-4 py-2 w-full rounded outline-0 h-30 border border-dotted"
 value={detail}
 onChange={(e)=>{
  SetDetail(e.target.value)
 }}
 />

<button className="bg-olive-500 active:scale-95 w-full text-black rounded h-10">Add note</button>
     

  </form>
  
<div className="lg:w-1/2 lg:border-l-4  p-20">
  <h1 className="text-3xl font-bold">Recent Notes</h1>
  <div className="flex flex-wrap item-start justify-start gap-5 m-5 h-full overflow-auto">
  {task.map(function(elem,idx){

return   <div key={idx} className="flex flex-col justify-between overflow-auto  item-start relative break-all bg-cover  text-black p-10 h-65 w-65 rounded-2xl 
bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh_bISqEVJhzS0KJ8j5dx9A0kir2yzzENQfQ&s')]">

<h3 className="leading-tight  text-xl font-bold text-black">{elem.title}</h3>
<p className="mt-2 leading-tight font-medium text-gray-600 ">{elem.detail}</p>
<button
onClick={()=> {
  deleteNote(idx)
}}
className="w-full cursor-pointer active:scale-95 bg-gray-600 py-1 mt-10 text-xs rounded font-bold">Delete</button>
</div>

  })}
  


  
  </div>
</div>

  </div>
)

}


export default App