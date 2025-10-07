// src/services/mailService.ts
import { IMail, IUser } from "../types/mail";

// Mock users
const mockUsers: IUser[] = [
  { id: "u1", name: "Alice Johnson", email: "alice@example.com" },
  { id: "u2", name: "Bob Smith", email: "bob@example.com" },
  { id: "u3", name: "Charlie", email: "charlie@example.com" },
  { id: "u4", name: "Diana Prince", email: "diana@example.com" },
  { id: "u5", name: "Emily Davis", email: "emily@example.com" },
];

// For readability
const getUser = (id: string) => mockUsers.find((u) => u.id === id)!;

// Mock mails
const mockMails: IMail[] = [
  // Inbox mails
  {
    id: "m1",
    sender: getUser("u2"), // Bob Smith
    recipients: [getUser("u1")], // Alice Johnson
    subject: "Welcome to our service",
    body: "Hi Alice, thank you for joining us! Let me know if you have any questions.",
    timestamp: new Date().toISOString(),
    isRead: false,
    folder: "inbox",
  },
  {
    id: "m3",
    sender: getUser("u4"), // Diana Prince
    recipients: [getUser("u1")],
    subject: "Meeting tomorrow",
    body: "Hi Alice, are you available for the project meeting tomorrow at 10 AM?",
    timestamp: new Date(Date.now() - 3600 * 1000 * 5).toISOString(), // 5 hours ago
    isRead: true,
    folder: "inbox",
  },
  {
    id: "m4",
    sender: getUser("u5"), // Emily Davis
    recipients: [getUser("u1")],
    subject: "",
    body: "This is a mail without a subject but contains body text.",
    timestamp: new Date(Date.now() - 3600 * 1000 * 10).toISOString(), // 10 hours ago
    isRead: false,
    folder: "inbox",
  },

  // Sent mails
  {
    id: "m2",
    sender: getUser("u1"), // Alice Johnson
    recipients: [getUser("u3")], // Charlie
    subject: "Project update",
    body: "Hi Charlie, the project is on track. We’ve completed phase 1.",
    timestamp: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    isRead: true,
    folder: "sent",
  },
  {
    id: "m6",
    sender: getUser("u1"),
    recipients: [getUser("u2"), getUser("u5")], // Bob and Emily
    subject: "Team Lunch Friday",
    body: "Hi all, let's have a team lunch on Friday at noon. Please RSVP.",
    timestamp: new Date(Date.now() - 3600 * 1000 * 20).toISOString(), // 20 hours ago
    isRead: true,
    folder: "sent",
  },

  // Draft mails
  {
    id: "m5",
    sender: getUser("u1"),
    recipients: [getUser("u4")], // Diana
    subject: "Draft: Budget proposal",
    body: "Hi Diana, I’m working on the budget proposal. Draft coming soon...",
    timestamp: new Date(Date.now() - 3600 * 1000 * 2).toISOString(), // 2 hours ago
    isRead: false,
    folder: "drafts",
  },
  {
    id: "m7",
    sender: getUser("u1"),
    recipients: [getUser("u3")], // Charlie
    subject: "",
    body: "Draft mail body without subject",
    timestamp: new Date(Date.now() - 3600 * 1000 * 3).toISOString(),
    isRead: false,
    folder: "drafts",
  },

  // Trash mails
  {
    id: "m8",
    sender: getUser("u2"), // Bob
    recipients: [getUser("u1")],
    subject: "Old announcement",
    body: "This is an old announcement that has been deleted.",
    timestamp: new Date(Date.now() - 86400000 * 5).toISOString(), // 5 days ago
    isRead: true,
    folder: "trash",
  },
  {
    id: "m9",
    sender: getUser("u1"),
    recipients: [getUser("u5")], // Emily
    subject: "Deleted message",
    body: "Oops, this email was sent by mistake and then deleted.",
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
    isRead: true,
    folder: "trash",
  },
];

// Simulated async fetch function by folder
export const fetchMailsByFolder = async (folder: IMail["folder"]): Promise<IMail[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockMails.filter((mail) => mail.folder === folder));
    }, 300); // 300ms simulated delay
  });
};