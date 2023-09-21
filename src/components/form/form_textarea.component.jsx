import React from "react";

const FormTextArea = ({
  label,
  name,
  id,
  value,
  type,
  onChange,
  placeholder,
  error,
  classNames = "",
  cols,
  rows,
}) => {
  return (
    <div className={`form-group ${classNames}`}>
      {label && <label htmlFor={id}>{label}</label>}

      <textarea
        name={name}
        id={id}
        value={value}
        onChange={onChange}
        rows={rows}
        cols={cols}
        className={`form-control form-control-sm ${
          error !== "" ? "is-invalid" : ""
        }`}
        placeholder={placeholder}
      ></textarea>
      <span className="text-danger">{error}</span>
    </div>
  );
};

export default FormTextArea;
