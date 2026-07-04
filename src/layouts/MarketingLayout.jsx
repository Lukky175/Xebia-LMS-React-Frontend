import { Outlet } from "react-router-dom";

import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";

function MarketingLayout() {

    return (
        <>
            <Navbar />

            <Outlet />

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