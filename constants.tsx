import { Clinic, Doctor, Service, Testimonial } from './types';
import { Stethoscope, Activity, ShieldCheck, Smile, Users, Clock, MapPin, Phone } from 'lucide-react';

export const CLINICS: Clinic[] = [
  {
    id: 'c1',
    name: 'Apex Mumbai Hub',
    city: 'Mumbai',
    address: '101, Nariman Point, Mumbai, MH 400021',
    phone: '+91 22 5550 0199',
    hours: 'Mon-Sat: 9am - 8pm',
    image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=600&q=80',
    coordinates: { lat: 18.9256, lng: 72.8242 },
    tags: ['Open Now', 'Implants', 'Emergency']
  },
  {
    id: 'c2',
    name: 'Apex Delhi South',
    city: 'New Delhi',
    address: 'M-Block Market, Greater Kailash II, New Delhi, DL 110048',
    phone: '+91 11 4440 0144',
    hours: 'Mon-Sun: 10am - 8pm',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80',
    coordinates: { lat: 28.5272, lng: 77.2389 },
    tags: ['Braces', 'Open Now']
  },
  {
    id: 'c3',
    name: 'Apex Bangalore Tech Park',
    city: 'Bangalore',
    address: 'Prestige Tech Park, Outer Ring Rd, Bangalore, KA 560103',
    phone: '+91 80 2220 0123',
    hours: 'Mon-Sat: 8am - 9pm',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0833860?auto=format&fit=crop&w=600&q=80',
    coordinates: { lat: 12.9378, lng: 77.6934 },
    tags: ['Emergency', 'Implants']
  },
  {
    id: 'c4',
    name: 'Apex Hyderabad Hills',
    city: 'Hyderabad',
    address: 'Road No. 36, Jubilee Hills, Hyderabad, TS 500033',
    phone: '+91 40 6660 0198',
    hours: 'Mon-Sat: 9am - 7pm',
    image: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&w=600&q=80',
    coordinates: { lat: 17.4313, lng: 78.4069 },
    tags: ['Braces', 'Implants']
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'General Dentistry',
    description: 'Routine checkups, scaling, polishing, and preventative care to maintain optimal oral health.',
    iconName: 'Activity'
  },
  {
    id: 's2',
    title: 'Cosmetic Solutions',
    description: 'Teeth whitening, veneers, and smile designing to give you the confident smile you deserve.',
    iconName: 'Smile'
  },
  {
    id: 's3',
    title: 'Orthodontics',
    description: 'Invisalign, clear aligners, and traditional braces for patients of all ages.',
    iconName: 'Users'
  },
  {
    id: 's4',
    title: 'Oral Surgery',
    description: 'Expert wisdom tooth extractions, implants, and reconstructive procedures.',
    iconName: 'Stethoscope'
  },
  {
    id: 's5',
    title: 'Emergency Care',
    description: 'Priority appointments for urgent dental pain, trauma, or infections.',
    iconName: 'Clock'
  },
  {
    id: 's6',
    title: 'Pediatric Dentistry',
    description: 'Specialized care for children, focusing on cavity prevention and habit correction.',
    iconName: 'ShieldCheck'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'd1',
    name: 'Dr. Ananya Sharma',
    specialty: 'Orthodontist',
    locationId: 'c1',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&q=80',
    credentials: ['MDS (Ortho), AIIMS Delhi', 'Invisalign Certified'],
    experience: '12+ yrs'
  },
  {
    id: 'd2',
    name: 'Dr. Rajesh Patel',
    specialty: 'Oral Surgeon',
    locationId: 'c2',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=300&q=80',
    credentials: ['MDS (Maxillofacial), Manipal', 'Fellow, IBOMS'],
    experience: '15+ yrs'
  },
  {
    id: 'd3',
    name: 'Dr. Priya Reddy',
    specialty: 'General Dentist',
    locationId: 'c3',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=300&q=80',
    credentials: ['BDS, Nair Hospital Mumbai', 'Member, IDA'],
    experience: '8+ yrs'
  },
  {
    id: 'd4',
    name: 'Dr. Vikram Singh',
    specialty: 'Cosmetic Dentist',
    locationId: 'c1',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=300&q=80',
    credentials: ['MDS, King George Lucknow', 'AACD Member'],
    experience: '10+ yrs'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    text: "The most professional dental experience I've ever had in Mumbai. The clinic at Nariman Point is world-class.",
    author: "Rahul Mehta",
    role: "Patient, Mumbai",
    rating: 5
  },
  {
    id: 't2',
    text: "I was nervous about my root canal, but Dr. Patel at the Delhi clinic made the process painless.",
    author: "Sneha Gupta",
    role: "Patient, New Delhi",
    rating: 5
  },
  {
    id: 't3',
    text: "Consistent quality. I travel between Bangalore and Hyderabad for work and Apex handles my records seamlessly.",
    author: "Arjun Reddy",
    role: "Patient, Bangalore",
    rating: 4
  }
];