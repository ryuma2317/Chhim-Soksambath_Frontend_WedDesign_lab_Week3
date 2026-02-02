import { useState } from 'react'
import './App.css'

function TodoItem() {
  return <li>Task Item</li>;
}

function TodoList() {
  return (
    <ul>
      <TodoItem />
      <TodoItem />
      <TodoItem />
      <TodoItem />
    </ul>
  );
}

function App() {
  const [text, setText] = useState("");
  const tasks = ["Buy groceries", "Clean the house", "Study React"];
  
  return (
    <div>
      <h1>My Task List</h1>
      <p>Total tasks: {tasks.length}</p>
      <input 
        type="text" 
        placeholder="Enter a task..." 
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button>Add Task</button>
      <TodoList />
    </div>
  )
}

export default App