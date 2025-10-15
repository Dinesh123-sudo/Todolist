import { useEffect, useState } from "react"
import Create from "./Create"
import axios from "axios"
import './App.css'
const Home=()=>{
  
    const[todos,setTodos]=useState([])
    useEffect(()=>{
      
        axios.get('http://localhost:3001/get')
        .then(res=>setTodos(res.data))
        .catch(err=>console.log(err))
    },[])

    const handleedit=(id)=>{
        axios.put('http://localhost:3001/update/'+id)
        .then(res=>console.log(res.data))
        .catch(err=>console.log(err))
    }

    const handledelete= async (id)=>{
        try{
            const res=await axios.delete(`http://localhost:3001/delete/${id}`)
           console.log(res.data)
        }
       catch(err){console.log(err)}
    }
   return (
    <div className="home">
        <h1>Todo List</h1>
        <Create/>
         {
         todos.length===0 ? <div><h2>No Record</h2></div>
           : todos.map(todo=>
                <div className="task">
                    <div className="checkbox" onClick={()=>handleedit(todo._id)}>
                      <input value="on" type="radio" className="icon" /> 
                        <p className={todo.done?"line":""}>{todo.task}</p>
                    </div>
                    <div>
                     <span><button onClick={()=>handledelete(todo._id)} className="icon">Delete</button></span>
                    </div>
                </div>
            )
         }
    </div>
   )
}

export default Home