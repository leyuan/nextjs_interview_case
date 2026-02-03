import { NextRequest, NextResponse } from "next/server";
import { validateFeedback } from "@/lib/validation";

// Simulated database delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validation = validateFeedback(body);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Simulate database operation
    await delay(1000);

    // 10% chance of random failure (simulates real-world flakiness)
    if (Math.random() < 0.1) {
      return NextResponse.json(
        { error: "Database connection timeout" },
        { status: 500 }
      );
    }

    // Success
    return NextResponse.json({
      success: true,
      message: "Feedback submitted successfully",
      id: `feedback_${Date.now()}`,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
