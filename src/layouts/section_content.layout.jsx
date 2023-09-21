import React from "react";

const SectionContent = ({ children }) => {
  return (
    <section className="content">
      <div className="container-fluid">{children}</div>
    </section>
  );
};

export default SectionContent;
