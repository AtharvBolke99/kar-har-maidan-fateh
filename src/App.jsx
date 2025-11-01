import React from "react";
import "./App.css";
import { useState } from "react";
import TaskCard from "./TaskCard";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDiscription, setNewDiscription] = useState("");

  return (
    <div>
      <h1 className="header">ToDo App</h1>
      <p>Stores your daily task and make your life easy....</p>
      <div className="main-container">
        <div className="main-card">
          {tasks.map((task, index) => {
            return <TaskCard key={index} task={task.title} Discription={task.Discription} />;
          })}
        </div>
        <div className="input-container">
          <h2>Add Your Task</h2>
          <div className="task">
            <input
              type="text"
              placeholder="Enter the task"
              className="input-task"
              value={newTitle}
              onChange={(e) => {
                setNewTitle(e.target.value);
              }}
            />
            <textarea
              type="text"
              placeholder="enter the discription"
              className="input-task"
              value={newDiscription}
              onChange={(e) => {
                setNewDiscription(e.target.value);
              }}
            />
          </div>
          <button
            className="btn"
            onClick={() => {
              setTasks([{title:newTitle, Discription:newDiscription},...tasks]);
              setNewTitle("");
              setNewDiscription("");
            }}
          >
            Add Task
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
