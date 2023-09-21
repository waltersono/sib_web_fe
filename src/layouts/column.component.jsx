import React from "react";

const Column = ({ classNames, children }) => {
  return <div className={classNames}>{children}</div>;
};

export default Column;
