import React from "react";

const FormSelect = ({ label, name, id, value, onChange, options, error }) => {
  return (
    <div className="form-group">
      {label && <label htmlFor={id}>{label}</label>}
      <select
        name={name}
        id={id}
        value={value}
        onChange={onChange}
        className={`form-control form-control-sm ${
          error !== "" ? "is-invalid" : ""
        }`}
      >
        <option value="">{`-- ${options.length} opcoes encontradas --`}</option>
        {options.map((option) => {
          return (
            <option key={option.id} value={option.code ?? option.id}>
              {option.designation}
            </option>
          );
        })}
      </select>
      <span className="text-danger">{error}</span>
    </div>
  );
};

export default FormSelect;
