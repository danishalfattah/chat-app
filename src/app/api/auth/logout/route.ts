import { NextRequest, NextResponse } from "next/server";
import { SuccessResponse } from "@/lib/types";

/**
 * POST /api/auth/logout
 * Logout endpoint (JWT is stateless, so this is mainly for client-side cleanup)
 */
export async function POST(request: NextRequest) {
  // Since JWT is stateless, we don't need to do anything on the server
  // The client will remove the token from localStorage
  
  return NextResponse.json(
    {
      success: true,
      message: "Logged out successfully",
    } as SuccessResponse,
    { status: 200 }
  );
}
