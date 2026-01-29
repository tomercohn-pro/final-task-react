import { useState, useEffect } from 'react'
import './index.css'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import FilterControl from './components/FilterControl'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("my-tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all");
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    localStorage.setItem("my-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const addTask = (text) => {
    const newTask = { id: Date.now(), text: text, completed: false };
    setTasks([...tasks, newTask]);
    showNotification("✨ המשימה נוספה בהצלחה!");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
    showNotification("🗑️ המשימה נמחקה");
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, text: newText } : task
    ));
    showNotification("✏️ המשימה עודכנה");
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const activeCount = tasks.filter(t => !t.completed).length;

  return (
    <>
      <div className="app-container">
        <h1>מנהל המשימות שלי</h1>
        
        <TaskInput onAddTask={addTask} />
        <FilterControl filter={filter} setFilter={setFilter} />

        <div style={{ marginBottom: '15px', fontWeight: 'bold', color: '#666', fontSize: '0.9rem' }}>
          משימות לביצוע: {activeCount}
        </div>

        <TaskList 
          tasks={filteredTasks} 
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
          onEditTask={editTask}
        />
      </div>

      {notification && (
        <div className="notification-toast">
          {notification}
        </div>
      )}
    </>
  )
}

export default App