import React from "react";

const Button = ({ type, typeClass, icon, title, onClick }) => {
  return (
    <button
      type={type}
      className={`btn btn-sm bg-${typeClass}`}
      onClick={onClick}
    >
      <i className={`fa-solid fa-${icon}`}></i> {title}
    </button>
  );
};

export default Button;
