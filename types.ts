export interface Clinic {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  image: string;
  coordinates: { lat: number; lng: number };
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  locationId: string; // Links to Clinic
  image: string;
  credentials: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon name mapping
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
  role: string; // e.g., "Patient, New York"
  rating: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}