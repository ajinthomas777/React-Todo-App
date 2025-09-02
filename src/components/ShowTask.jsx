const ShowTask = ({ tasklist, setTasklist, handleEdit, handleDelete, toggleComplete }) => {
  // Clear all tasks
  const clearAllTasks = () => {
    setTasklist([]);
  };

  return (
    <section className="showTask">
      {/* Header with task count */}
      <div className="head">
        <div>
          <span className="title">Todo</span>
          <span className="count">{tasklist.length}</span>
        </div>
        <button className="clearAll" onClick={clearAllTasks}>
          Clear All
        </button>
      </div>

      {/* List of tasks */}
      <ul>
        {tasklist.map((item) => (
          <li key={item.id} className={item.completed ? 'completed' : ''}>
            {/* Clicking task toggles complete */}
            <p onClick={() => toggleComplete(item.id)}>
              <span className="name">{item.name}</span>
              <span className="time">{item.time}</span>
            </p>
            {/* Edit & Delete buttons */}
            <i className="bi bi-pencil-square" onClick={() => handleEdit(item.id)}></i>
            <i className="bi bi-trash" onClick={() => handleDelete(item.id)}></i>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ShowTask;
