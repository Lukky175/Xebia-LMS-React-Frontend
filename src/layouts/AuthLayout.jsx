import { Outlet } from "react-router-dom";

import Navbar from "../components/navbar/Navbar";

function AuthLayout() {

    return (
        <>
            <Navbar />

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