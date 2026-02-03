interface FeedbackData {
  name: string;
  email: string;
  message: string;
}

interface SubmitResult {
  success: boolean;
  error?: string;
  id?: string;
}

/**
 * Submits feedback to the API.
 *
 * Note: This function doesn't handle network errors properly.
 * If fetch() itself throws (e.g., network offline), the error propagates up.
 */
export async function submitFeedback(data: FeedbackData): Promise<SubmitResult> {
  // BUG #3: No try-catch around fetch
  // If the network fails, this throws and the caller might not handle it
  const response = await fetch("/api/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    return {
      success: false,
      error: result.error || `Request failed with status ${response.status}`,
    };
  }

  return {
    success: true,
    id: result.id,
  };
}
