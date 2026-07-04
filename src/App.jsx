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

        <ThemeProvider>

            <BrowserRouter>

                <Routes>

                    <Route path="/" element={ <Navigate to="/home"  replace/> }/>
                    
                    <Route element={ <MarketingLayout />}>

                        <Route path="/home" element={<HomePage />}/>

                        <Route path="/faq" element={<FAQPage />} />

                        <Route path="/contact" element={<ContactPage />} />

                    </Route>


                    <Route element={<AuthLayout />}>

                        <Route path="/login" element={<LoginPage />} />

                    </Route>


                    <Route element={ <DashboardLayout /> } >

                        <Route path="/dashboard" element={ <DashboardPage /> } />

                    </Route>

                </Routes>

            </BrowserRouter>

        </ThemeProvider>

    );
}

export default App;