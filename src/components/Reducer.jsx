const Reducer = (state, action) => {
    switch (action.type) {
        case "GET_TODO":
            return {
                ...state,
                tasks: action.tasks
            }
        case "ADD_TODO":
            return {
                ...state,
                tasks: [
                    ...state.tasks,
                    {...action.task},
                ]
            }
        case "UPDATE_TODO":
            return {
                ...state,
                tasks: state.tasks.map((task) => task.id == action.id
                    ? { ...task, taskName: action.taskName, taskDesc: action.taskDesc }
                    : task)
            }
        case "SET_FILTER":
            return {
                ...state,
                filteredTask: action.value
            }

        case "SET_TASK_NAME":
            return {
                ...state,
                taskName: action.value
            }
        case "SET_TASK_DESC":
            return {
                ...state,
                taskDesc: action.value
            }
        case "SET_TODO_DATA":
            const updateTask = state.tasks.find((task) => task.id == action.id);
            return {
                ...state,
                currentId: action.id,
                taskName: updateTask.taskName,
                taskDesc: updateTask.taskDesc
            }
        case "RESET_FORM":
            return {
                ...state,
                currentId: null,
                taskName: "",
                taskDesc: ""
            }

        case "UPDATE_STATUS":
            return {
                ...state,
                tasks: state.tasks.map((task) => task.id == action.id
                    ? { ...task, status: action.status }
                    : task)
            }

        case "DELETE_TASK":
            return {
                ...state,
                tasks: state.tasks.filter((task) => task.id !== action.id)
            }

        default:
            return state;
    }
}

export default Reducer;