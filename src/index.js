import React from "react";
import ReactDOM from "react-dom/client";
import "./i18n";
import { HelmetProvider } from "react-helmet-async";

// LEVEL2
import { ThemeProvider } from "./context/ThemeContext";
import App from "./App";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <HelmetProvider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </HelmetProvider>
  </React.StrictMode>
);
