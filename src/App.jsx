import { useEffect, useReducer, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Form from "./components/Form";
import TodoCard from "./components/TodoCard";
import Reducer from "./components/Reducer";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { filterTodo, getTodo, createTodo, updateTodo, updateStatus, deleteTodo } from "./components/slices/TodoSlice";

function App() {
  const todos = useSelector((state)=> (state.todo.tasks));
  const filteredTodos = useSelector((state)=> (state.todo.filteredTask));
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [message, setmessage] = useState("");

  const loadTodos = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/todo");
      dispatch(getTodo(res.data))
    } catch (error) {
      setmessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const createTodos = async (todo) => {
    try {
      setLoading(true);
      const res = await axios.post("/todo", {
        taskName: todo.taskName,
        taskDesc: todo.taskDesc,
        status: "Not Completed",
      });
      dispatch(createTodo(res.data));
    } catch (error) {
      setmessage(error.message);
    } finally {
      setLoading(false);
    }
  };


  const updateTodos = async(todo) => {
    try {
      console.log(todo);
      
      setLoading(true);
      dispatch(updateTodo({ id: todo.id, taskName: todo.taskName, taskDesc: todo.taskDesc }))
      await axios.put(`/todo/${todo.id}`, {
        taskName: todo.taskName,
        taskDesc: todo.taskDesc
      });
    } catch (error) {
      setmessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  const changeStatus = async(todo) => {
    try {
      setLoading(true);
      dispatch(updateStatus({id: todo.id, status: todo.status}))
      const res = await axios.put(`/todo/${todo.id}`, {
        status: todo.status,
      });
    } catch (error) {
      setmessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  const deleteTodos = async(id) => {
    try {
      setLoading(true);
      const res = await axios.delete(`/todo/${id}`);
      dispatch(deleteTodo(id))
    } catch (error) {
      setmessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTodos();
  }, []);

  const filterdTaskList = todos.filter((todo) => {
    if (filteredTodos === "All") return true;
    return todo.status === filteredTodos;
  });

  return (
    <div className="container">
      <Header />
      <div className="body-container">
        <div className="form-container">
          <Form
          createTodo={createTodos} 
          updateTodo={updateTodos}
          dispatcher={dispatch}
          />
        </div>
        <div className="todo-container">
          <div className="todo-head">
            <h3>My Tasks</h3>
            <select
              value={filteredTodos}
              onChange={(e) =>
                dispatch(filterTodo(e.target.value))
              }
            >
              <option value="All">All</option>
              <option value="Not Completed">Not Completed</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <hr />

          {loading && (
            <h4 style={{ textAlign: "center" }}>
              <i>Loading...</i>
            </h4>
          )}

          {todos.length > 0 ? (
            filterdTaskList.length > 0 ? (
              filterdTaskList.map((task) => (
                <TodoCard 
                key={task.id} 
                task={task} 
                dispatcher={dispatch}
                updateStatus={changeStatus}
                deleteTodo={deleteTodos}
                />
              ))
            ) : (
              <h4 style={{ textAlign: "center" }}>
                <i>No results found for this status...</i>
              </h4>
            )
          ) : (
            !loading && (
              <h4 style={{ textAlign: "center" }}>
                {message ? <i>{message}</i> : <i>Create your tasks</i>}
              </h4>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
