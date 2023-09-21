import React from "react";

const TableData = ({ content, colspan }) => {
  return <td colSpan={colspan}>{content}</td>;
};

export default TableData;
