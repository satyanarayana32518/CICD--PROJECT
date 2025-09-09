export interface User {
  id: string;
  username: string;
  email: string;
}

export interface FileItem {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadDate: Date;
  shareLink: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface ValidationErrors {
  email?: string;
  password?: string;
  username?: string;
  name?: string;
  message?: string;
}