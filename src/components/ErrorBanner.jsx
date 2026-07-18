import React from "react";
import { AlertTriangle } from "lucide-react";
import { COLORS } from "../theme.js";

export default function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <div
      className="font-body fade-up"
      style={{
        marginTop: 18,
        padding: "12px 16px",
        background: "rgba(193,85,59,0.12)",
        border: `1px solid ${COLORS.coral}`,
        borderRadius: 4,
        color: COLORS.coralSoft,
        fontSize: 14,
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      <AlertTriangle size={16} color={COLORS.coral} /> {message}
    </div>
  );
}
