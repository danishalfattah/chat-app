import { getMessagesCollection } from "./db";
import { User, Message, MessageDocument } from "./types";

/**
 * Hard-coded users for authentication
 * Password for all users: "password123"
 * Pre-hashed with bcrypt (salt rounds: 10)
 */
const USERS: User[] = [
  {
    id: "1",
    username: "Billy",
    // password123 hashed
    passwordHash: "$2b$10$u3fpWLcSZ5QLw/dCZBS2HOCQ5amHkJV8.Zfk6Vz2jC0zRAlLUiaqe",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "2",
    username: "Yusrizal",
    // password123 hashed
    passwordHash: "$2b$10$u3fpWLcSZ5QLw/dCZBS2HOCQ5amHkJV8.Zfk6Vz2jC0zRAlLUiaqe",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "3",
    username: "Danish",
    // password123 hashed
    passwordHash: "$2b$10$u3fpWLcSZ5QLw/dCZBS2HOCQ5amHkJV8.Zfk6Vz2jC0zRAlLUiaqe",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "4",
    username: "Farah",
    // password123 hashed
    passwordHash: "$2b$10$u3fpWLcSZ5QLw/dCZBS2HOCQ5amHkJV8.Zfk6Vz2jC0zRAlLUiaqe",
    createdAt: new Date("2024-01-01"),
  },
];

/**
 * Get all users
 * @returns Array of users
 */
export function getUsers(): User[] {
  return USERS;
}

/**
 * Find a user by username
 * @param username - Username to search for
 * @returns User object or undefined if not found
 */
export function findUserByUsername(username: string): User | undefined {
  return USERS.find((user) => user.username === username);
}

/**
 * Get all messages from MongoDB
 * @returns Array of messages sorted by timestamp (oldest first)
 */
export async function getAllMessages(): Promise<Message[]> {
  try {
    const collection = await getMessagesCollection();
    
    // Fetch all messages sorted by timestamp ascending (oldest first)
    const documents = await collection
      .find({})
      .sort({ timestamp: 1 })
      .toArray();

    // Convert MongoDB documents to Message type
    return documents.map(docToMessage);
  } catch (error) {
    console.error("Error fetching messages:", error);
    throw new Error("Failed to fetch messages");
  }
}

/**
 * Create a new message in MongoDB
 * @param username - Username of the sender
 * @param content - Message content
 * @returns Created message
 */
export async function createMessage(
  username: string,
  content: string
): Promise<Message> {
  try {
    const collection = await getMessagesCollection();

    const document: Omit<MessageDocument, "_id"> = {
      username,
      content,
      timestamp: new Date(),
    };

    const result = await collection.insertOne(document as MessageDocument);

    // Return the created message
    return {
      id: result.insertedId.toString(),
      username,
      content,
      timestamp: document.timestamp,
    };
  } catch (error) {
    console.error("Error creating message:", error);
    throw new Error("Failed to create message");
  }
}

/**
 * Convert MongoDB document to Message type
 * @param doc - MongoDB document
 * @returns Message object
 */
function docToMessage(doc: MessageDocument): Message {
  return {
    id: doc._id.toString(),
    username: doc.username,
    content: doc.content,
    timestamp: doc.timestamp,
  };
}
