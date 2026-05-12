/*
main.tsx

License: Apache License 2.0
Author: Muhammad Anan Osman

Surfaces the proof of concept gallery for this project.
*/

import React from "react"; // Import React
import ReactDOM from "react-dom/client"; // Import React DOM
import { BrowserRouter } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";

import App from "./App";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);