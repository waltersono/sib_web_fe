import React from "react";

const FormInput = ({
  label,
  name,
  id,
  value,
  type,
  onChange,
  placeholder,
  error,
  classNames = "",
  disabled = false,
}) => {
  return (
    <div className={`form-group ${classNames}`}>
      {label && <label htmlFor={id}>{label}</label>}
      <input
        type={type}
        name={name}
        id={id}
        value={value}
        disabled={disabled}
        onChange={onChange}
        className={`form-control form-control-sm ${
          error !== "" ? "is-invalid" : ""
        }`}
        placeholder={placeholder}
      />
      <span className="text-danger">{error}</span>
    </div>
  );
};

export default FormInput;
