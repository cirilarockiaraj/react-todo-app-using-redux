import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import axios from "axios";
import { Provider } from "react-redux";
import { store } from "./components/store/StateStore.jsx";

axios.defaults.baseURL = "https://6b0ef5d09c7de9cee4071af0.mockapi.io/api/v1";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <StrictMode>
      <App />
    </StrictMode>
  </Provider>
);
