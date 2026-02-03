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

export async function submitFeedback(data: FeedbackData): Promise<SubmitResult> {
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
