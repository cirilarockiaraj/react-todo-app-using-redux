import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todo",
  initialState: {
    taskName: "",
    taskDesc: "",
    tasks: [],
    filteredTask: "All",
    currentId: null,
  },
  reducers: {
    getTodo: (state, action) => {
      state.tasks = [...action.payload];
    },
    createTodo: (state, action) => {
      state.tasks = [...state.tasks, action.payload];
    },
    updateTodo: (state, action) => {
      state.tasks = state.tasks.map((task) =>
        task.id == action.payload.id
          ? {
              ...task,
              taskName: action.payload.taskName,
              taskDesc: action.payload.taskDesc,
            }
          : task,
      );
    },
    setTaskName: (state, action) => {
      state.taskName = action.payload;
    },
    setTaskDesc: (state, action) => {
      state.taskDesc = action.payload;
    },
    setTodoData: (state, action) => {
      const updateTask = state.tasks.find((task) => task.id == action.payload);
      ((state.currentId = action.payload),
        (state.taskName = updateTask.taskName),
        (state.taskDesc = updateTask.taskDesc));
    },
    filterTodo: (state, action) => {
      state.filteredTask = action.payload;
    },
    updateStatus: (state, action) => {
      state.tasks = state.tasks.map((task) =>
        task.id == action.payload.id
          ? { ...task, status: action.payload.status }
          : task,
      );
    },
    deleteTodo: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
    resetForm: (state) => {
      state.taskName = "";
      state.taskDesc = "";
      state.currentId = null;
    },
  },
});

export const {getTodo, createTodo, updateTodo, setTaskName, setTaskDesc, setTodoData, updateStatus, deleteTodo, filterTodo, resetForm} = todoSlice.actions;
export default todoSlice.reducer;
