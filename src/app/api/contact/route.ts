import { NextRequest, NextResponse } from "next/server";

// Simple in-memory storage (replace with database in production)
const messages: any[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // In production, you would:
    // 1. Save to a database
    // 2. Send an email notification
    // 3. Add spam protection (reCAPTCHA, rate limiting)

    const newMessage = {
      id: Date.now(),
      name,
      email,
      phone,
      subject,
      message,
      timestamp: new Date().toISOString(),
    };

    messages.push(newMessage);

    // Log to console (replace with database/email in production)
    console.log("New contact form submission:", newMessage);

    return NextResponse.json(
      { success: true, message: "Message received" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
