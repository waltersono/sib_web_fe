import React from "react";

const Toggle = ({ label, id, isChecked, onChange }) => {
  return (
    <div className="form-group">
      <div className="custom-control custom-switch">
        <input
          type="checkbox"
          className="custom-control-input"
          value={isChecked}
          id={id}
          onChange={onChange}
        />
        <label className="custom-control-label" htmlFor={id}>
          {label}
        </label>
      </div>
    </div>
  );
};

export default Toggle;
