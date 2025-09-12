import React, { useState } from 'react';
import { useTasks } from '../TaskContext';

const TaskForm = ({ onClose, taskToEdit }) => {
  const { addTask, updateTask } = useTasks();
  const [title, setTitle] = useState(taskToEdit ? taskToEdit.title : '');
  const [description, setDescription] = useState(taskToEdit ? taskToEdit.description : '');
  const [dueDate, setDueDate] = useState(taskToEdit ? taskToEdit.dueDate.substring(0,10) : '');
  const [priority, setPriority] = useState(taskToEdit ? taskToEdit.priority : 'medium');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !dueDate) {
      alert('Title and Due Date are required');
      return;
    }
    const taskData = { title, description, dueDate, priority };
    if (taskToEdit) {
      await updateTask(taskToEdit._id, taskData);
    } else {
      await addTask(taskData);
    }
    onClose();
  };

  return (
    <div className="task-form-overlay">
      <form className="task-form" onSubmit={handleSubmit}>
        <h2>{taskToEdit ? 'Edit Task' : 'New Task'}</h2>
        <label>Title*</label>
        <input type="text" value={title} onChange={e => setTitle(e.target.value)} required />
        <label>Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} />
        <label>Due Date*</label>
        <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} required />
        <label>Priority</label>
        <select value={priority} onChange={e => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <div className="form-buttons">
          <button type="submit">{taskToEdit ? 'Update' : 'Add'}</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
