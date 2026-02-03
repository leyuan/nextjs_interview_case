"use client";

import { useState } from "react";

interface SubmitButtonProps {
  onSubmit: () => Promise<void>;
}

/**
 * A button component that handles form submission with loading state.
 *
 * Known issue reported by QA:
 * - Sometimes the button stays in "Submitting..." state even after the request completes
 */
export function SubmitButton({ onSubmit }: SubmitButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    await onSubmit();
    // BUG #1: No finally block - if onSubmit throws, loading state never resets
    // BUG #2: No error handling at all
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
