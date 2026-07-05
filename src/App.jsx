/**
 * ==========================================================
 * Author       : Lakshit Tyagi
 * Organization : Xebia
 * Project      : Xebia Learning Management System (LMS)
 * File         : src/App.jsx
 *
 * Purpose:
 * Serves as the root component of the application.
 *
 * Responsibilities:
 * - Configure client-side routing.
 * - Register shared layouts.
 * - Define application routes.
 * - Initialize global providers.
 *
 * Architecture:
 * React Router is used to organize the application
 * into logical route groups:
 *
 * • Marketing Layout
 *     - /home
 *     - /faq
 *     - /contact
 *
 * • Authentication Layout
 *     - /login
 *
 * • Dashboard Layout
 *     - /dashboard
 *
 * ==========================================================
 */

import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
} from "react-router-dom";

import { ThemeProvider }
from "./contexts/ThemeContext";

import AuthLayout
from "./layouts/AuthLayout";

import DashboardLayout
from "./layouts/DashboardLayout";

import MarketingLayout
from "./layouts/MarketingLayout";

import ContactPage
from "./pages/ContactPage";

import DashboardPage
from "./pages/DashboardPage";

import FAQPage
from "./pages/FAQPage";

import HomePage
from "./pages/HomePage";

import LoginPage
from "./pages/LoginPage";

function App() {

    return (

        /* Makes theme state available throughout the entire application. */
        <ThemeProvider>
            {/* Enables client-side routing using the HTML5 History API. */}
            <BrowserRouter>

                <Routes>
                    {/* Redirect the root URL to the Home page. */}
                    <Route path="/" element={ <Navigate to="/home"  replace/> }/>
                    {/* Public marketing pages sharing the Navbar and Footer. */}
                    <Route element={ <MarketingLayout />}>

                        <Route path="/home" element={<HomePage />}/>

                        <Route path="/faq" element={<FAQPage />} />

                        <Route path="/contact" element={<ContactPage />} />

                    </Route>

                    {/* Authentication-related routes. */}
                    <Route element={<AuthLayout />}>

                        <Route path="/login" element={<LoginPage />} />

                    </Route>

                    {/* Dashboard routes intended for authenticated users. */}
                    <Route element={ <DashboardLayout /> } >

                        <Route path="/dashboard" element={ <DashboardPage /> } />

                    </Route>

                </Routes>

            </BrowserRouter>

        </ThemeProvider>

    );
}

export default App;