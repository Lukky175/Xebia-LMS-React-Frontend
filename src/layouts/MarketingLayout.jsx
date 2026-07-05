/**
 * ==========================================================
 * Author       : Lakshit Tyagi
 * Organization : Xebia
 * Project      : Xebia Learning Management System (LMS)
 * File         : src/layouts/MarketingLayout.jsx
 *
 * Purpose:
 * Defines the shared layout for all public-facing
 * pages of the application.
 *
 * Responsibilities:
 * - Display the global navigation bar.
 * - Render public page content.
 * - Display the global footer.
 *
 * Routes Using This Layout:
 * - /home
 * - /faq
 * - /contact
 *
 * Why a Layout?
 * Common UI components such as the Navbar and
 * Footer are defined once and automatically
 * shared across all marketing pages.
 * ==========================================================
 */

import { Outlet } from "react-router-dom";

import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";

/**
 * MarketingLayout Component
 *
 * @returns {JSX.Element}
 * Shared layout for public-facing routes.
 */
function MarketingLayout() {

    return (
        <>
            {/* Global navigation */}
            <Navbar />

            {/* Active public page */}
            <Outlet />

            {/* Global footer */}
            <Footer />
        </>
    );
}

export default MarketingLayout;

/*
This gives:

/home
/faq
/contact

Navbar + Footer.
*/