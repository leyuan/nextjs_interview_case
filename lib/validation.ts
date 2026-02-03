interface FeedbackInput {
  name?: string;
  email?: string;
  message?: string;
}

interface ValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Validates feedback form input on the server side.
 */
export function validateFeedback(input: FeedbackInput): ValidationResult {
  if (!input.name || input.name.trim().length === 0) {
    return { valid: false, error: "Name is required" };
  }

  if (!input.email || input.email.trim().length === 0) {
    return { valid: false, error: "Email is required" };
  }

  // Simple email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email)) {
    return { valid: false, error: "Invalid email format" };
  }

  if (!input.message || input.message.trim().length === 0) {
    return { valid: false, error: "Message is required" };
  }

  if (input.message.length > 1000) {
    return { valid: false, error: "Message must be less than 1000 characters" };
  }

  return { valid: true };
}
