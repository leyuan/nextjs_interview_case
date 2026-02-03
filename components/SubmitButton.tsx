"use client";

import { useState } from "react";

interface SubmitButtonProps {
  onSubmit: () => Promise<void>;
}

export function SubmitButton({ onSubmit }: SubmitButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    await onSubmit();
    setLoading(false);
  };

  return (
    <button
      type="button"
      disabled={loading}
      onClick={handleClick}
      style={{
        padding: "0.75rem 1.5rem",
        backgroundColor: loading ? "#ccc" : "#0070f3",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: loading ? "not-allowed" : "pointer",
        fontSize: "1rem",
      }}
    >
      {loading ? "Submitting..." : "Submit Feedback"}
    </button>
  );
}
