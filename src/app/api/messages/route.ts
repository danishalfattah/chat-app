import { NextRequest, NextResponse } from "next/server";
import { verifyToken, extractTokenFromHeader } from "@/lib/auth";
import { getAllMessages, createMessage } from "@/lib/storage";
import {
  MessagesResponse,
  MessageCreateResponse,
  ErrorResponse,
} from "@/lib/types";

/**
 * GET /api/messages
 * Get all messages (requires authentication)
 */
export async function GET(request: NextRequest) {
  try {
    // Extract and verify token
    const authHeader = request.headers.get("authorization");
    const token = extractTokenFromHeader(authHeader);

    if (!token) {
      return NextResponse.json(
        {
          error: "Authentication Error",
          message: "No token provided",
        } as ErrorResponse,
        { status: 401 }
      );
    }

    // Verify token
    try {
      verifyToken(token);
    } catch (error) {
      return NextResponse.json(
        {
          error: "Authentication Error",
          message: error instanceof Error ? error.message : "Invalid token",
        } as ErrorResponse,
        { status: 401 }
      );
    }

    // Fetch all messages
    const messages = await getAllMessages();

    return NextResponse.json(
      {
        messages,
      } as MessagesResponse,
      { status: 200 }
    );
  } catch (error) {
    console.error("Get messages error:", error);
    return NextResponse.json(
      {
        error: "Server Error",
        message: "Failed to fetch messages",
      } as ErrorResponse,
      { status: 500 }
    );
  }
}

/**
 * POST /api/messages
 * Create a new message (requires authentication)
 */
export async function POST(request: NextRequest) {
  try {
    // Extract and verify token
    const authHeader = request.headers.get("authorization");
    const token = extractTokenFromHeader(authHeader);

    if (!token) {
      return NextResponse.json(
        {
          error: "Authentication Error",
          message: "No token provided",
        } as ErrorResponse,
        { status: 401 }
      );
    }

    // Verify token and extract user info
    let username: string;
    try {
      const payload = verifyToken(token);
      username = payload.username;
    } catch (error) {
      return NextResponse.json(
        {
          error: "Authentication Error",
          message: error instanceof Error ? error.message : "Invalid token",
        } as ErrorResponse,
        { status: 401 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { message: content } = body;

    // Validate input
    if (!content || typeof content !== "string") {
      return NextResponse.json(
        {
          error: "Validation Error",
          message: "Message content is required",
        } as ErrorResponse,
        { status: 400 }
      );
    }

    // Trim and validate message length
    const trimmedContent = content.trim();
    if (trimmedContent.length === 0) {
      return NextResponse.json(
        {
          error: "Validation Error",
          message: "Message cannot be empty",
        } as ErrorResponse,
        { status: 400 }
      );
    }

    if (trimmedContent.length > 1000) {
      return NextResponse.json(
        {
          error: "Validation Error",
          message: "Message is too long (max 1000 characters)",
        } as ErrorResponse,
        { status: 400 }
      );
    }

    // Create message
    const newMessage = await createMessage(username, trimmedContent);

    return NextResponse.json(
      {
        success: true,
        message: newMessage,
      } as MessageCreateResponse,
      { status: 201 }
    );
  } catch (error) {
    console.error("Create message error:", error);
    return NextResponse.json(
      {
        error: "Server Error",
        message: "Failed to create message",
      } as ErrorResponse,
      { status: 500 }
    );
  }
}
