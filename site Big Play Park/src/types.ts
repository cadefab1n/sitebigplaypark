export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: 'admin' | 'client';
}

export interface PartyPackage {
  id: string;
  name: string;
  description: string;
  pricePerGuest: number;
  minGuests: number;
  duration: number; // in hours
  items: string[];
  features: string[]; // for comparison
}

export interface Booking {
  id: string;
  clientId?: string;
  childName: string;
  childAge: number;
  date: string; // ISO string
  timeSlot: string;
  packageId: string;
  guestCount: number;
  theme: string;
  whatsapp: string;
  observations?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  totalPrice: number;
  createdAt: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  message: string;
  status: 'new' | 'contacted' | 'negotiating' | 'converted' | 'lost';
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string; // markdown
  excerpt: string;
  coverImage: string;
  category: string;
  author: string;
  publishedAt: string;
}
