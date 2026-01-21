import React from "react";
import { AlertCircle, CheckCircle, XCircle, Info } from "lucide-react";

export default function Alert({ type = "info", message, onClose }) {
  const types = {
    success: {
      bg: "bg-green-50",
      border: "border-green-200",
      text: "text-green-800",
      icon: <CheckCircle className="w-5 h-5 text-green-600" />,
    },
    error: {
      bg: "bg-red-50",
      border: "border-red-200",
      text: "text-red-800",
      icon: <XCircle className="w-5 h-5 text-red-600" />,
    },
    warning: {
      bg: "bg-yellow-50",
      border: "border-yellow-200",
      text: "text-yellow-800",
      icon: <AlertCircle className="w-5 h-5 text-yellow-600" />,
    },
    info: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      text: "text-blue-800",
      icon: <Info className="w-5 h-5 text-blue-600" />,
    },
  };

  const style = types[type] || types.info;

  return (
    <div
      className={`${style.bg} ${style.border} ${style.text} border rounded-lg p-4 mb-4 flex items-start gap-3`}
    >
      {style.icon}
      <p className="flex-1">{message}</p>
      {onClose && (
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <XCircle className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
