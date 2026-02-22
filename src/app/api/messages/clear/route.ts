import { NextRequest, NextResponse } from "next/server";
import { getMessagesCollection } from "@/lib/db";
import { SuccessResponse, ErrorResponse } from "@/lib/types";

/**
 * DELETE /api/messages/clear
 * Clear all messages (for testing purposes)
 * WARNING: This will delete ALL messages permanently!
 */
export async function DELETE(request: NextRequest) {
  try {
    const collection = await getMessagesCollection();
    
    // Delete all messages
    const result = await collection.deleteMany({});
    
    return NextResponse.json(
      {
        success: true,
        message: `Cleared ${result.deletedCount} messages`,
      } as SuccessResponse,
      { status: 200 }
    );
  } catch (error) {
    console.error("Clear messages error:", error);
    return NextResponse.json(
      {
        error: "Server Error",
        message: "Failed to clear messages",
      } as ErrorResponse,
      { status: 500 }
    );
  }
}
