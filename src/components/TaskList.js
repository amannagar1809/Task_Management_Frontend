import React, { useState } from 'react';
import { useTasks } from '../TaskContext';
import TaskForm from './TaskForm';

const priorityColors = {
  low: '#d4edda',
  medium: '#fff3cd',
  high: '#f8d7da'
};

const TaskList = () => {
  const { tasks, updateTask, deleteTask, pagination, fetchTasks, loading } = useTasks();
  const [editingTask, setEditingTask] = useState(null);

  const handleToggleStatus = (task) => {
    updateTask(task._id, { status: task.status === 'completed' ? 'pending' : 'completed' });
  };

  const handleEdit = (task) => {
    setEditingTask(task);
  };

  const handleDelete = (id) => {
    deleteTask(id);
  };

  const closeForm = () => {
    setEditingTask(null);
  };

  const handlePageChange = (newPage) => {
    fetchTasks(newPage);
  };

  if (loading) return <p>Loading tasks...</p>;

  return (
    <div>
      {editingTask && <TaskForm taskToEdit={editingTask} onClose={closeForm} />}
      <ul>
        {tasks.map(task => (
          <li key={task._id} className={`priority-${task.priority}`}>
            <div>
              <strong>{task.title}</strong>
              <span>Due: {new Date(task.dueDate).toLocaleDateString()} | Status: {task.status} | Priority: {task.priority}</span>
            </div>
            <div>
              <button onClick={() => handleToggleStatus(task)}>
                {task.status === 'completed' ? 'Mark Pending' : 'Mark Completed'}
              </button>
              <button onClick={() => handleEdit(task)}>Edit</button>
              <button onClick={() => handleDelete(task._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="pagination">
        <button disabled={pagination.currentPage <= 1} onClick={() => handlePageChange(pagination.currentPage - 1)}>Previous</button>
        <span>Page {pagination.currentPage} of {pagination.totalPages}</span>
        <button disabled={pagination.currentPage >= pagination.totalPages} onClick={() => handlePageChange(pagination.currentPage + 1)}>Next</button>
      </div>
    </div>
  );
};

export default TaskList;
