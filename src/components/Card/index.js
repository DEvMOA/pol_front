import React from "react";

export default function Card({ children, className = "", hover = false }) {
  return (
    <div
      className={`bg-white rounded-lg shadow-md overflow-hidden ${
        hover ? "hover:shadow-lg transition-shadow duration-200" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

Card.Header = function CardHeader({ children, className = "" }) {
  return <div className={`p-6 border-b ${className}`}>{children}</div>;
};

Card.Body = function CardBody({ children, className = "" }) {
  return <div className={`p-6 ${className}`}>{children}</div>;
};

Card.Footer = function CardFooter({ children, className = "" }) {
  return (
    <div className={`p-6 border-t bg-gray-50 ${className}`}>{children}</div>
  );
};
