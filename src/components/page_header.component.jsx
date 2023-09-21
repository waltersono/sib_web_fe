import React from "react";

const PageHeader = ({ title, showLoader = false, children }) => {
  return (
    <div className="content-header">
      <div className="container-fluid">
        <div className="row mb-2">
          <div className="col-sm-6">
            <div className="d-flex align-items-center">
              <h1 className="m-0">{title}</h1>{" "}
              {showLoader && <i className="fa-solid fa-spinner"></i>}
            </div>
          </div>
          <div className="col-sm-6">
            <div className="float-sm-right">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageHeader;
