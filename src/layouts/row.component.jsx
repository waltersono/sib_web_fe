import React from "react";

const Row = ({ children, className }) => {
  return (
    <div className={`row ${className != undefined ? className : ""}`}>
      {children}
    </div>
  );
};

export default Row;
