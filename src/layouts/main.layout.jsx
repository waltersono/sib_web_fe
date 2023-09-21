import React from "react";
import Loader from "../components/loader.component";
import NavbarLayout from "./navbar.layout";
import AsideLayout from "./aside.layout";
import FooterLayout from "./footer.layout";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="hold-transition sidebar-mini layout-fixed">
      <div className="wrapper">
        <React.Fragment>
          <NavbarLayout />

          <AsideLayout />

          <div className="content-wrapper">
            <Outlet />
          </div>
        </React.Fragment>

        <FooterLayout />

        <aside className="control-sidebar control-sidebar-dark"></aside>
      </div>
    </div>
  );
};

export default MainLayout;
