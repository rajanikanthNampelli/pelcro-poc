import React from "react";

const StaticTextContent = () => {
  const staticData = {
    title: "Welcome to Our Platform",
    body: "An executive can refer to a high-level manager in a company who makes decisions, or the branch of government responsible for implementing and enforcing laws. In government, the executive is one of the main organs of the state, led by elected officials who manage administration, implement policies, and maintain order, while in a business context, an executive is an individual with significant administrative authority and responsibility. ",
  };

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f8f9fa",
        borderRadius: "8px",
        border: "1px solid #dee2e6",
        margin: "10px 0",
      }}
    >
      <h2
        style={{
          color: "#2c3e50",
          marginBottom: "15px",
          fontSize: "24px",
        }}
      >
        {staticData.title}
      </h2>
      <p
        style={{
          color: "#495057",
          lineHeight: "1.6",
          fontSize: "16px",
          margin: "0",
        }}
      >
        {staticData.body}
      </p>
    </div>
  );
};

export default StaticTextContent;
