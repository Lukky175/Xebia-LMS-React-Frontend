/**
 * ==========================================================
 * Author       : Lakshit Tyagi
 * Organization : Xebia
 * Project      : Xebia Learning Management System (LMS)
 * File         : src/pages/HomePage.jsx
 *
 * Purpose:
 * Route entry point for the application's
 * public landing page.
 *
 * Responsibilities:
 * - Render the Home component.
 *
 * Route:
 * - /home
 *
 * Note:
 * Presentation logic is delegated to the
 * Home component.
 * ==========================================================
 */

/**
 * HomePage Component
 *
 * @returns {JSX.Element}
 * Renders the Home component.
 */

import Home from "../components/home/Home";

function HomePage() {
    return <Home />;
}

export default HomePage;