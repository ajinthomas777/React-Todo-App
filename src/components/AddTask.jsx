const AddTask = ({ handleSubmit, editid, task, setTask }) => {
  // Update input value when user types
  const handleInputChange = (event) => {
    setTask(event.target.value); // update parent state
  };

  return (
    <section className="addTask">
      {/* Form to add or update task */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="taskInput"
          value={task} // controlled input
          placeholder="Add a new task"
          maxLength="25"
          autoComplete="off"
          onChange={handleInputChange}
        />
        {/* Button changes text if editing */}
        <button type="submit">{editid ? 'Update' : 'Add'}</button>
      </form>
    </section>
  );
};

export default AddTask;
