import React, { useState } from 'react'


export default function Taskform({addTask}) {

   const [task,setTask] = useState(' ');   // intial value is empty and , variable name is task, handler is setTask
   const [priority, setPriority] = useState('medium');      //  similar previous
   const [category, setCatagory] = useState('General');     // similar previous 

   const handlesubmit = (e) => {
       e.preventDefault();
       addTask({text:task, priority, category, completed: false});

       // rest
   }

        
  return (
    
      <form onSubmit={handlesubmit} id ='task-form'>

        <div id='inp'>
             <input type='text' placeholder='Enter the task' 

             // for changing the data  -> onChange

             onChange={(e)=> setTask(e.target.value)}/>    
             <span><button type='submit'>Add Task</button></span>
             
            {/* <h1>{task}</h1>*/}  
            
        </div>

        <div id ='btns'>
          <select onChange={(e) => setPriority(e.target.value)}>
            <option value="high">High</option>
            <option value="mediem">Medium</option>
            <option value="low">Low</option>
          </select>
       

        <select onChange={(e) => setCatagory(e.target.value)}>
            <option value="general">General</option>
            <option value="work">Work</option>
            <option value="personal">Personal</option>
          </select>

           </div>

           
           <h1>{task} {priority} {category}</h1>  
      </form>
    
  )
}
