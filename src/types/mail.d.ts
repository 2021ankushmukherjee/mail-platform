export interface IUser {
  id: string;
  name: string;
  email: string;
}

export interface IMail {
  id: string;
  sender: IUser;
  recipients: IUser[];
  subject: string;
  body: string;
  timestamp: string; // ISO date string
  isRead: boolean;
  folder: 'inbox' | 'sent' | 'drafts' | 'trash';
}