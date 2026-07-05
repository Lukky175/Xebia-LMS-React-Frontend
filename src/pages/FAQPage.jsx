/**
 * ==========================================================
 * Author       : Lakshit Tyagi
 * Organization : Xebia
 * Project      : Xebia Learning Management System (LMS)
 * File         : src/pages/FAQPage.jsx
 *
 * Purpose:
 * Route entry point for the Frequently
 * Asked Questions page.
 *
 * Responsibilities:
 * - Render the FAQ component.
 *
 * Route:
 * - /faq
 *
 * Note:
 * All business logic and accordion
 * functionality are implemented inside
 * the FAQ component.
 * ==========================================================
 */

/**
 * FAQPage Component
 *
 * @returns {JSX.Element}
 * Renders the FAQ component.
 */

import FAQ from "../components/faq/FAQ";

function FAQPage() {
    return <FAQ />;
}

export default FAQPage;