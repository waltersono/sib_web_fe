import React from "react";

const CardBody = ({ classNames, children }) => {
  return <div className={`card-body ${classNames}`}>{children}</div>;
};

export default CardBody;
