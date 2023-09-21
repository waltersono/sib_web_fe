import React from "react";
import { Link } from "react-router-dom";

const ButtonLink = ({ to, typeClass, icon, title }) => {
  return (
    <Link to={to} className={`btn btn-sm bg-${typeClass}`}>
      <i className={`left fa-solid fa-${icon}`}></i> {title}
    </Link>
  );
};

export default ButtonLink;
