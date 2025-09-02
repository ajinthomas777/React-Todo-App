import { useState, useEffect } from 'react'; // React hooks for state and lifecycle
import './App.css';
import Header from './components/Header'; // Header component
import AddTask from './components/AddTask'; // Form to add/update tasks
import ShowTask from './components/ShowTask'; // List of tasks

function App() {
  // State for the current input text (controlled input for AddTask)
  const [currentTask, setCurrentTask] = useState('');

  // State for the list of tasks (loaded initially from localStorage if available)
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasklist');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // State to track if we are editing a specific task (stores that task's id)
  const [editingId, setEditingId] = useState(null);

  // Handle form submission (Add or Update a task)
  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page refresh
    if (!currentTask.trim()) return; // ignore empty input

    const timestamp = new Date(); // generate unique id & time
    const formattedTime = `${timestamp.toLocaleTimeString()} ${timestamp.toLocaleDateString()}`;

    if (editingId !== null) {
      // If editing, update the matching task
      const updatedTasks = tasks.map((item) =>
        item.id === editingId
          ? { ...item, name: currentTask, time: formattedTime }
          : item
      );
      setTasks(updatedTasks);
      setEditingId(null); // reset edit mode
    } else {
      // If new task, create it
      const newTask = {
        id: timestamp.getTime(), // unique id from timestamp
        name: currentTask, // text from input
        time: formattedTime, // date + time
        completed: false, // default not completed
      };
      setTasks((prevTasks) => [...prevTasks, newTask]); // add to list
    }

    setCurrentTask(''); // clear input box
  };

  // Edit task (load text into input box for editing)
  const handleEdit = (taskId) => {
    const foundTask = tasks.find((item) => item.id === taskId);
    if (foundTask) {
      setCurrentTask(foundTask.name);
      setEditingId(taskId); // enter edit mode
    }
  };

  // Delete a task
  const handleDelete = (taskId) => {
    const filteredTasks = tasks.filter((item) => item.id !== taskId);
    setTasks(filteredTasks);
  };

  // Toggle a task between completed & not completed
  const toggleComplete = (taskId) => {
    const updatedTasks = tasks.map((item) =>
      item.id === taskId ? { ...item, completed: !item.completed } : item
    );
    setTasks(updatedTasks);
  };

  // Save tasks to localStorage whenever `tasks` state changes
  useEffect(() => {
    localStorage.setItem('tasklist', JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="App">
      <div className="container">
        {/* Header */}
        <Header>Taskmate</Header>

        {/* Add / Update task form */}
        <AddTask
          handleSubmit={handleSubmit}
          editid={editingId}
          task={currentTask}
          setTask={setCurrentTask}
        />

        {/* Show list of tasks */}
        <ShowTask
          tasklist={tasks}
          setTasklist={setTasks}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          toggleComplete={toggleComplete}
        />
      </div>
    </div>
  );
}

export default App;



// 1. State in App.js

// currentTask → what user typed in input.
// tasks → list of todos (saved in localStorage).
// editingId → which task we’re editing (null if none).

// 2. Functions (Handlers)

// handleSubmit → add new task or update existing one.
// handleEdit → load task into input box, set editingId.
// handleDelete → remove a task.
// toggleComplete → mark task done/undone.
// useEffect → keep tasks saved in localStorage.

// 3. UI Components

// Header → title + logo.
// AddTask → form for adding/updating tasks.
// ShowTask → list of tasks, with edit/delete/complete.




// // WORKING
// 1.User types in input → currentTask updates via setCurrentTask.

// 2.User clicks Add:

//   If no editingId → add a new task into tasks.

//   If editingId set → update that task in tasks.

//   Reset input + clear editingId.

// 3.User clicks Edit → that task’s name goes into input, editingId set.

// 4.User clicks Delete → task removed from tasks.

// 5.User clicks Complete → toggle task’s completed flag.

// 6.Every update → useEffect saves tasks to localStorage.