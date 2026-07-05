/**
 * ==========================================================
 * Author       : Lakshit Tyagi
 * Organization : Xebia
 * Project      : Xebia Learning Management System (LMS)
 * File         : src/main.jsx
 *
 * Purpose:
 * Application entry point.
 *
 * Responsibilities:
 * - Initialize the React application.
 * - Load global styles.
 * - Render the root App component.
 * - Enable React Strict Mode during development.
 * ==========================================================
 */

import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";

import App from "./App";

// Mount the React application to the
// root DOM element defined in index.html.
ReactDOM.createRoot(
    document.getElementById("root")
).render(

    /* React Strict Mode helps identify
        potential issues during development.
        It does not affect production builds. */
    <React.StrictMode>

        <App />

    </React.StrictMode>
);