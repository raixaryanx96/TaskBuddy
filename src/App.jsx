import React, { useEffect, useState } from 'react'
import Taskform from './Component/Taskform'
import Tasklist from './Component/Tasklist'
import Progresstracker from './Component/Progresstracker'

export default function App() {

  const [tasks, settasks] = useState([]);

  useEffect(() => {
     localStorage.setItem("tasks", JSON.stringify(tasks));
  })

  const addTask = (task) => {
    settasks([...tasks, task]);
  }

  return (
    <div>
      <header>
        <h1>TaskMan</h1>
        <p><i>Your friendly Task Manager</i></p>
      </header>
  
      <Taskform />
      <Tasklist />
      <Progresstracker />
    

      <button>clear All Tasks</button>
    </div>
  )
}
