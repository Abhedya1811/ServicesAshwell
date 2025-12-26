import React, { useEffect } from "react";
import Lottie from "lottie-react";
import robotError from "../assets/robot-error.json";

const RobotPopup = ({ message, onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div
      style={{
        position: "fixed",
        top: "30px",
        left: "50%",
        transform: "translateX(-50%)",
        background: "rgba(0, 0, 0, 0)", // transparent background
        padding: "18px 32px",
        borderRadius: "16px",
        color: "white",
        textAlign: "center",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: "18px",
        animation: "fadeInOut 3s ease-in-out",
      }}
    >
      <div style={{ width: 100, height: 100 }}>
        <Lottie animationData={robotError} loop={true} />
      </div>
      <span
        style={{
          fontSize: "1.4rem",
          fontWeight: "600",
          textShadow: "0 0 8px rgba(255,255,255,0.4)",
        }}
      >
        {message}
      </span>

      <style>
        {`
          @keyframes fadeInOut {
            0% { opacity: 0; transform: translateX(-50%) translateY(-15px); }
            10% { opacity: 1; transform: translateX(-50%) translateY(0); }
            90% { opacity: 1; transform: translateX(-50%) translateY(0); }
            100% { opacity: 0; transform: translateX(-50%) translateY(-15px); }
          }
        `}
      </style>
    </div>
  );
};

export default RobotPopup;
