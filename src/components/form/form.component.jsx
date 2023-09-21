import React from "react";

const Form = ({ onSubmit, encType = "", children }) => {
  return (
    <form className="form" onSubmit={onSubmit} encType={encType}>
      {children}
    </form>
  );
};

export default Form;
