import React, { createContext, useContext, useReducer } from 'react';

// Initial state
const initialState = {
  tasks: [],
};

// Action types
const ADD_TASK = 'ADD_TASK';
const REMOVE_TASK = 'REMOVE_TASK';
const TOGGLE_TASK = 'TOGGLE_TASK';

// Reducer
function taskReducer(state, action) {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, { id: Date.now(), text: action.payload, completed: false }],
      };
    case REMOVE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
      };
    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload ? { ...task, completed: !task.completed } : task
        ),
      };
    default:
      return state;
  }
}

// Create context
const TaskContext = createContext();

// Provider component
export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const addTask = (text) => dispatch({ type: ADD_TASK, payload: text });
  const removeTask = (id) => dispatch({ type: REMOVE_TASK, payload: id });
  const toggleTask = (id) => dispatch({ type: TOGGLE_TASK, payload: id });

  return (
    <TaskContext.Provider value={{ tasks: state.tasks, addTask, removeTask, toggleTask }}>
      {children}
    </TaskContext.Provider>
  );
}

// Custom hook to use the TaskContext
export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
