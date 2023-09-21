import React from "react";

const FormFile = ({
  label,
  id,
  name,
  filename,
  url,
  value,
  onChange,
  accept,
  multiple = false,
}) => {
  return (
    <div className="form-group">
      {label && <label htmlFor={id}>{label}</label>}
      <div className="input-group">
        <div className="custom-file">
          <input
            type="file"
            className="custom-file-input"
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            accept={accept}
            multiple={multiple}
          />
          <label className="custom-file-label" htmlFor={id}>
            {filename === "" ? "Escolha o ficheiro" : filename}
          </label>
        </div>
        <div className="input-group-append">
          <a href={url} className="input-group-text">
            Ver Ficheiro
          </a>
        </div>
      </div>
    </div>
  );
};

export default FormFile;
