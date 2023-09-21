import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const AsideLayout = () => {
  const [resource, setResource] = useState("");
  const currentUser = useSelector((state) => state.user.currentUser);
  const onClickLinkHandler = (resource) => {
    setResource(resource);
  };

  const onClickMenuItemHandler = (e) => {
    e.preventDefault();
  };
  return (
    <aside className="main-sidebar sidebar-light-primary elevation-4">
      <a href="index3.html" className="brand-link">
        <img
          src="/dist/img/sibmobile.png"
          alt="INAS Logo"
          className="brand-image img-circle elevation-3"
          styles="opacity: .8"
        />
        <span className="brand-text font-weight-light text-success">
          SIB WEB
        </span>
      </a>

      <div className="sidebar">
        <div className="user-panel mt-3 pb-3 mb-3 d-flex">
          <div className="image">
            <img
              src="/dist/img/avatar.png"
              className="img-circle elevation-2"
              alt="User Image"
            />
          </div>
          <div className="info">
            <a
              href="https://www.linkedin.com/in/waltersono/"
              className="d-block"
              target="_blank"
            >
              {currentUser.first_name} {currentUser.last_name}
            </a>
          </div>
        </div>

        <nav className="mt-2">
          <ul
            className="nav nav-pills nav-sidebar flex-column"
            data-widget="treeview"
            role="menu"
            data-accordion="false"
          >
            <li className="nav-item">
              <a
                href="#"
                className="nav-link"
                onClick={onClickMenuItemHandler}
                onTouchMove={onClickMenuItemHandler}
              >
                <i className="nav-icon fas fa-cog"></i>
                <p>
                  Administra&ccedil;&atilde;o
                  <i className="right fas fa-angle-left"></i>
                </p>
              </a>
              <ul className="nav nav-treeview">
                <NavItem
                  to={"users"}
                  label={"Usuarios"}
                  isActive={`users` === resource}
                  onClick={() => onClickLinkHandler("users")}
                />
                <NavItem
                  to={"projects"}
                  label={"Projectos"}
                  isActive={`projects` === resource}
                  onClick={() => onClickLinkHandler("projects")}
                />
                <NavItem
                  to={"teams"}
                  label={"Equipes"}
                  isActive={`teams` === resource}
                  onClick={() => onClickLinkHandler("teams")}
                />
                <NavItem
                  to={"forms"}
                  label={"Formularios"}
                  isActive={`forms` === resource}
                  onClick={() => onClickLinkHandler("forms")}
                />

                <NavItem
                  to={"households"}
                  label={"Agregados Familiares"}
                  isActive={`households` === resource}
                  onClick={() => onClickLinkHandler("households")}
                />
              </ul>
            </li>
          </ul>

          <ul
            className="nav nav-pills nav-sidebar flex-column"
            data-widget="treeview"
            role="menu"
            data-accordion="false"
          >
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={onClickMenuItemHandler}>
                <i className="nav-icon fas fa-chart-simple"></i>
                <p>
                  Analise de Dados
                  <i className="right fas fa-angle-left"></i>
                </p>
              </a>
              <ul className="nav nav-treeview">
                <NavItem
                  to={"instances"}
                  label={"Instancias"}
                  isActive={`instances` === resource}
                  onClick={() => onClickLinkHandler("instances")}
                />
                <NavItem
                  to={"duplicates"}
                  label={"Duplicados"}
                  isActive={`duplicates` === resource}
                  onClick={() => onClickLinkHandler("duplicates")}
                />
              </ul>
            </li>
          </ul>
          <ul
            className="nav nav-pills nav-sidebar flex-column"
            data-widget="treeview"
            role="menu"
            data-accordion="false"
          >
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={onClickMenuItemHandler}>
                <i className="nav-icon fas fa-circle-exclamation"></i>
                <p>
                  Gest&atilde;o de Casos
                  <i className="right fas fa-angle-left"></i>
                </p>
              </a>
              <ul className="nav nav-treeview"></ul>
            </li>
          </ul>
          <ul
            className="nav nav-pills nav-sidebar flex-column"
            data-widget="treeview"
            role="menu"
            data-accordion="false"
          >
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={onClickMenuItemHandler}>
                <i className="nav-icon fas fa-money-bill"></i>
                <p>
                  Pagamento
                  <i className="right fas fa-angle-left"></i>
                </p>
              </a>
              <ul className="nav nav-treeview">
                <NavItem
                  to={"payment_maps"}
                  label={"Visualizar"}
                  isActive={`payment_maps` === resource}
                  onClick={() => onClickLinkHandler("payment_maps")}
                />

                <NavItem
                  to={"payment_maps/audit"}
                  label={"Auditar"}
                  isActive={`payment_maps/audits` === resource}
                  onClick={() => onClickLinkHandler("payment_maps/audits")}
                />
              </ul>
            </li>
          </ul>
          <ul
            className="nav nav-pills nav-sidebar flex-column"
            data-widget="treeview"
            role="menu"
            data-accordion="false"
          >
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={onClickMenuItemHandler}>
                <i className="nav-icon fas fa-cloud"></i>
                <p>
                  Migra&ccedil;&atilde;o
                  <i className="right fas fa-angle-left"></i>
                </p>
              </a>
              <ul className="nav nav-treeview">
                <NavItem
                  to={"migration/export"}
                  label={"Exportar"}
                  isActive={`migration/export` === resource}
                  onClick={() => onClickLinkHandler("migration/export")}
                />
              </ul>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
};

const NavItem = ({ to, label, isActive, onClick }) => {
  return (
    <li className={`nav-item`} onClick={onClick}>
      <Link to={to} className={`nav-link ${isActive ? "active" : ""}`}>
        <i className="far fa-circle nav-icon"></i>
        <p>{label}</p>
      </Link>
    </li>
  );
};

export default AsideLayout;
