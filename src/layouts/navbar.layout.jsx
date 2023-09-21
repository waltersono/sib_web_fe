import React from "react";
import { useDispatch } from "react-redux";
import { logout } from "../redux/slices/user_slice";
import { useNavigate, Link } from "react-router-dom";

const NavbarLayout = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const _onLogoutHandler = (e) => {
    e.preventDefault();

    dispatch(logout());

    navigate("/auth/login");
  };

  return (
    <nav className="main-header navbar navbar-expand navbar-white navbar-light">
      <ul className="navbar-nav">
        <li className="nav-item">
          <a className="nav-link" data-widget="pushmenu" href="#" role="button">
            <i className="fas fa-bars"></i>
          </a>
        </li>
      </ul>

      <ul className="navbar-nav ml-auto">
        <li className="nav-item dropdown">
          <a className="nav-link" data-toggle="dropdown" href="#">
            <i className="far fa-user"></i>
          </a>
          <div className="dropdown-menu dropdown-menu-lg dropdown-menu-right">
            <div className="dropdown-divider"></div>
            <Link to={"/users/profile"} className="dropdown-item">
              <i className="fas fa-pencil mr-2"></i> Definicoes de Perfil
            </Link>
            <Link to={"auth/update_password"} className="dropdown-item">
              <i className="fas fa-key mr-2"></i> Gerir Senha
            </Link>
            <div className="dropdown-divider"></div>
            <a href="#" className="dropdown-item" onClick={_onLogoutHandler}>
              <i className="fas fa-exit mr-2"></i> Sair
              <span className="float-right text-muted text-sm"></span>
            </a>
          </div>
        </li>
      </ul>
    </nav>
  );
};

export default NavbarLayout;
