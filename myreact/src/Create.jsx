import { useState } from "react";
import axois from 'axios'

const Create=()=>{
  
  const[task,setTask]=useState()
  const handleadd=()=>{
     
    axois.post('http://localhost:3001/add',{task:task})
    .then(result=>{
    })
    .catch(err=>console.log(err))
  }
  return(
    <div className="create_form">
     <input type="text" name="" id="" onChange={(e)=>setTask(e.target.value)}/>
     <button type="button" onClick={handleadd}>Add</button>
    </div>
  )
}
export default Create;