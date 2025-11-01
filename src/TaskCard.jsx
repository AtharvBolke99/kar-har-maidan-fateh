import React from 'react'
import './TaskCard.css'

function TaskCard({task, Discription}) {
  return (
    <div className="task-card">
       <h2 className='title'>{task}</h2>
       <p className='subtitle'>{Discription}</p>
    </div>
  )
}

export default TaskCard
