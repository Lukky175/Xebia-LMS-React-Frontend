/**
 * ==========================================================
 * Author       : Lakshit Tyagi
 * Organization : Xebia
 * Project      : Xebia Learning Management System (LMS)
 * File         : src/pages/ContactPage.jsx
 *
 * Purpose:
 * Route entry point for the Contact page.
 *
 * Responsibilities:
 * - Render the ContactForm component.
 * - Keep routing concerns separate from
 *   presentation logic.
 *
 * Route:
 * - /contact
 *
 * Note:
 * All UI, styling, and functionality are
 * implemented within the ContactForm component.
 * ==========================================================
 */

/**
 * ContactPage Component
 *
 * @returns {JSX.Element}
 * Renders the ContactForm component.
 */

import ContactForm from "../components/contact/ContactForm";

function ContactPage() {
    return <ContactForm />;
}

export default ContactPage;