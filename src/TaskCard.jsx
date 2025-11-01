import React from 'react'
import './TaskCard.css'

function TaskCard({task, Discription}) {
  return (
    <div className="task-card">
       <h2>{task}</h2>
       <p>{Discription}</p>
    </div>
  )
}

export default TaskCard
