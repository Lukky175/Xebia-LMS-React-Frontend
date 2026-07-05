/**
 * ==========================================================
 * Author       : Lakshit Tyagi
 * Organization : Xebia
 * Project      : Xebia Learning Management System (LMS)
 * File         : src/layouts/DashboardLayout.jsx
 *
 * Purpose:
 * Defines the shared layout for authenticated
 * dashboard pages.
 *
 * Responsibilities:
 * - Render dashboard-related routes.
 * - Provide a dedicated layout for future
 *   dashboard components such as sidebars,
 *   headers, and navigation menus.
 *
 * Current Routes:
 * - /dashboard
 *
 * Note:
 * This layout intentionally contains only an
 * Outlet. Shared dashboard UI will be added
 * as the application evolves.
 * ==========================================================
 */

import { Outlet } from "react-router-dom";


/**
 * DashboardLayout Component
 *
 * @returns {JSX.Element}
 * Layout container for dashboard routes.
 */
function DashboardLayout() {

    return <Outlet />;
}

export default DashboardLayout;

/*
This gives:

/dashboard

No navbar.

No footer.
*/