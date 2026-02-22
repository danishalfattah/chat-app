import { NextRequest, NextResponse } from "next/server";
import { findUserByUsername } from "@/lib/storage";
import { comparePassword, createToken } from "@/lib/auth";
import { LoginResponse, ErrorResponse } from "@/lib/types";

/**
 * POST /api/auth/login
 * Authenticate user and return JWT token
 */
export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    const { username, password } = body;

    // Validate input
    if (!username || !password) {
      return NextResponse.json(
        {
          error: "Validation Error",
          message: "Username and password are required",
        } as ErrorResponse,
        { status: 400 }
      );
    }

    // Find user by username
    const user = findUserByUsername(username);
    if (!user) {
      return NextResponse.json(
        {
          error: "Authentication Error",
          message: "Invalid username or password",
        } as ErrorResponse,
        { status: 401 }
      );
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.passwordHash);
    if (!isPasswordValid) {
      return NextResponse.json(
        {
          error: "Authentication Error",
          message: "Invalid username or password",
        } as ErrorResponse,
        { status: 401 }
      );
    }

    // Create JWT token
    const token = createToken(user.id, user.username);

    // Return success response with token
    return NextResponse.json(
      {
        token,
        username: user.username,
      } as LoginResponse,
      { status: 200 }
    );
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      {
        error: "Server Error",
        message: "An error occurred during login",
      } as ErrorResponse,
      { status: 500 }
    );
  }
}
