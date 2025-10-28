
// FIX: Import ReactElement type to resolve 'Cannot find namespace 'JSX'' error.
import type { ReactElement } from 'react';

export interface Service {
  icon: ReactElement;
  title: string;
  description: string;
  items: { name: string; price: string }[];
}

export interface TeamMember {
  name: string;
  role: string;
  imageUrl: string;
}

export type RequestStatus = 'Pending' | 'In Progress' | 'Completed' | 'Action Required';

export interface ServiceRequest {
  id: string;
  name: string;
  mobile: string;
  service: string;
  details: string;
  status: RequestStatus;
  submittedAt: Date;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
