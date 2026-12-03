import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { resetForm, setTaskDesc, setTaskName } from "./slices/TodoSlice";

const Form = ({ createTodo, updateTodo }) => {

  const dispatch = useDispatch();

  const { currentId, taskName, taskDesc } = useSelector(
    (state) => state.todo
  );

  const clearForm = () => {
    dispatch(resetForm());
  };

  const submitForm = async (e) => {
    e.preventDefault();

    const todo = {
      taskName: taskName,
      taskDesc: taskDesc
    };

    if (currentId) {
      await updateTodo({
        id: currentId,
        ...todo
      });
    } else {
      await createTodo(todo);
    }

    clearForm();
  };

  return (
    <form className="form" onSubmit={submitForm}>
      <div className="form-head">
        <i
          className={`fa-solid ${
            currentId ? "fa-pencil" : "fa-file-import"
          }`}
        ></i>

        <h3>{currentId ? "Update" : "Add"} Task</h3>
      </div>

      <hr />

      <div className="field-set">
        <label htmlFor="taskName">Task *</label>

        <input
          type="text"
          name="task_name"
          id="taskName"
          value={taskName ?? ""}
          onChange={(e) =>
            dispatch(setTaskName(e.target.value))
          }
          required
        />
      </div>

      <div className="field-set">
        <label htmlFor="taskDesc">Description</label>

        <textarea
          name="task_desc"
          id="taskDesc"
          value={taskDesc ?? ""}
          onChange={(e) =>
            dispatch(setTaskDesc(e.target.value))
          }
          rows={3}
        />
      </div>

      <div className="button-set">
        <button
          type="button"
          onClick={clearForm}
          className="clear-btn"
        >
          Clear
        </button>

        <button type="submit" className="add-btn">
          {currentId ? "Update" : "Add"}
        </button>
      </div>
    </form>
  );
};

export default Form;