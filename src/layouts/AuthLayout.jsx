/**
 * ==========================================================
 * Author       : Lakshit Tyagi
 * Organization : Xebia
 * Project      : Xebia Learning Management System (LMS)
 * File         : src/layouts/AuthLayout.jsx
 *
 * Purpose:
 * Defines the shared layout for authentication-related
 * pages.
 *
 * Responsibilities:
 * - Display the global navigation bar.
 * - Render authentication pages using React Router's
 *   Outlet component.
 *
 * Routes Using This Layout:
 * - /login
 *
 * Why a Layout?
 * React Router layouts allow multiple routes to share
 * common UI elements without duplicating code across
 * individual page components.
 * ==========================================================
 */

import { Outlet } from "react-router-dom";

import Navbar from "../components/navbar/Navbar";

/**
 * AuthLayout Component
 *
 * @returns {JSX.Element}
 * Shared layout for authentication pages.
 */
function AuthLayout() {

    return (
        <>
            {/* Shared navigation for authentication pages */}
            <Navbar />

            {/* Render the active child route */}
            <Outlet />
        </>
    );
}

export default AuthLayout;

/*
This gives:

/login

Navbar only.
*/