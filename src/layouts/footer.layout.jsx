import React from "react";

const FooterLayout = () => {
  return (
    <footer className="main-footer">
      <strong>
        Copyright &copy; 2017-{new Date().getFullYear()}{" "}
        <a target="_blank" href="https://inas.gov.mz" className="text-success">
          INAS
        </a>
        .
      </strong>
      Todos Direitos Reservados
      <div className="float-right d-none d-sm-inline-block">
        <b>Vers&atilde;o</b> {process.env.REACT_APP_VERSION}
      </div>
    </footer>
  );
};

export default FooterLayout;
