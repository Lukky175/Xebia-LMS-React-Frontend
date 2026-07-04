import { Outlet } from "react-router-dom";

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