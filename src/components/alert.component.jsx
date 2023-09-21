import React from "react";

const getElements = (type) => {
  let title = "";
  let icon = "";
  switch (type) {
    case "success":
      title = "Successo!";
      icon = "check";
      break;
    case "warning":
      title = "Perigo!";
      icon = "exclamation-triangle";
      break;
    case "danger":
      title = "Erro!";
      icon = "ban";
      break;
    case "info":
      title = "Informacao!";
      icon = "info";
      break;
    default:
      title = "Alert!";
      icon = "exclamation-triangle";
  }

  return { title, icon };
};

const Alert = ({ type, message }) => {
  const { title, icon } = getElements(type);
  return (
    <div className={`alert alert-${type} alert-dismissible`}>
      <button
        type="button"
        className="close"
        data-dismiss="alert"
        aria-hidden="true"
      >
        ×
      </button>
      <h5>
        <i className={`icon fas fa-${icon}`}></i> {title}
      </h5>
      {message}
    </div>
  );
};

export default Alert;
