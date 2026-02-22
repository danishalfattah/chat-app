import { ObjectId } from "mongodb";

// User types
export interface User {
  id: string;
  username: string;
  passwordHash: string;
  createdAt: Date;
}

// Message types
export interface Message {
  id: string;
  username: string;
  content: string;
  timestamp: Date;
}

// MongoDB document type (with _id from MongoDB)
export interface MessageDocument {
  _id: ObjectId;
  username: string;
  content: string;
  timestamp: Date;
}

// JWT payload type
export interface JWTPayload {
  userId: string;
  username: string;
  iat?: number; // Issued at timestamp
  exp?: number; // Expiration timestamp
}

// API Response types
export interface LoginResponse {
  token: string;
  username: string;
}

export interface MessagesResponse {
  messages: Message[];
}

export interface MessageCreateResponse {
  success: boolean;
  message: Message;
}

export interface ErrorResponse {
  error: string;
  message: string;
}

export interface SuccessResponse {
  success: boolean;
  message: string;
}
