import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css"; // Make sure this import is present here and correct
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(
  // You can temporarily remove StrictMode if issues arise (see react-quill)
  // <React.StrictMode>
  <App />
  // </React.StrictMode>
);
