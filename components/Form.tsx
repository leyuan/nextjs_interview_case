"use client";

import { useState } from "react";
import { redirect } from "next/navigation";
import { SubmitButton } from "./SubmitButton";
import { submitFeedback } from "@/lib/api";

/**
 * Feedback form component.
 *
 * Users report: Sometimes submitting succeeds (200 response) but the page
 * doesn't redirect to /dashboard
 */
export function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);

    const result = await submitFeedback({ name, email, message });

    if (result.success) {
      // BUG #2: redirect() from next/navigation cannot be used in client components
      // It only works in Server Components or Server Actions
      // Should use useRouter().push() instead
      redirect("/dashboard");
    } else {
      setError(result.error || "Something went wrong");
    }
  };

  return (
    <div style={{ maxWidth: "400px", marginTop: "1.5rem" }}>
      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="name" style={{ display: "block", marginBottom: "0.25rem" }}>
          Name
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "100%",
            padding: "0.5rem",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="email" style={{ display: "block", marginBottom: "0.25rem" }}>
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "0.5rem",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label htmlFor="message" style={{ display: "block", marginBottom: "0.25rem" }}>
          Message
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          style={{
            width: "100%",
            padding: "0.5rem",
            border: "1px solid #ccc",
            borderRadius: "4px",
            resize: "vertical",
          }}
        />
      </div>

      {error && (
        <div style={{
          padding: "0.75rem",
          backgroundColor: "#f8d7da",
          color: "#721c24",
          borderRadius: "4px",
          marginBottom: "1rem",
        }}>
          {error}
        </div>
      )}

      <SubmitButton onSubmit={handleSubmit} />
    </div>
  );
}
