/**
 * ==========================================================
 * Author       : Lakshit Tyagi
 * Organization : Xebia
 * Project      : Xebia Learning Management System (LMS)
 * File         : src/pages/LoginPage.jsx
 *
 * Purpose:
 * Route entry point for user authentication.
 *
 * Responsibilities:
 * - Render the LoginForm component.
 *
 * Route:
 * - /login
 *
 * Note:
 * Authentication UI and future login
 * functionality are implemented inside
 * the LoginForm component.
 * ==========================================================
 */

/**
 * LoginPage Component
 *
 * @returns {JSX.Element}
 * Renders the LoginForm component.
 */

import LoginForm from "../components/login/LoginForm";

function LoginPage() {
    return <LoginForm />;
}

export default LoginPage;