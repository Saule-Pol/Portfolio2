import { Outlet } from "react-router-dom";
import Navigation from "./components/Navigation/Navigation";

function Layout() {
  return (
    <>
      <Navigation />
      <div className="page-container">
        <Outlet />
      </div>
    </>
  );
}

export default Layout;