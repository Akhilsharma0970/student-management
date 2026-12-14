import React from "react";
import { Spinner } from "react-bootstrap";

const Loader = ({
  text = "Loading...",
  size = "lg",
  variant = "primary",
}) => {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center"
      style={{
        minHeight: "300px",
        width: "100%",
      }}
    >
      <Spinner
        animation="border"
        variant={variant}
        role="status"
        style={{ width: "3rem", height: "3rem" }}
      >
        <span className="visually-hidden">Loading...</span>
      </Spinner>

      <h5 className="mt-3 text-secondary">{text}</h5>
    </div>
  );
};

export default Loader;