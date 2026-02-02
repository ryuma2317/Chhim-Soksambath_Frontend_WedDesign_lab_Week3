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
  const tasks = ["Buy groceries", "Clean the house", "Study React"];
  
  return (
    <div>
      <h1>My Task List</h1>
      <p>Total tasks: {tasks.length}</p>
      <input type="text" placeholder="Enter a task..." />
      <button>Add Task</button>
      <TodoList />
    </div>
  )
}

export default App