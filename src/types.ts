export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  location: string;
  image: string;
  secondaryImages: string[];
  description: string;
  creativeProcess: string;
  results: string;
  technologies: string[];
  client: string;
  featured: boolean;
}

export interface Award {
  id: string;
  name: string;
  organization: string;
  year: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  clientRole: string;
  company: string;
  rating: number;
  avatar: string;
}

export interface Blog {
  id: string;
  title: string;
  category: string;
  readTime: string;
  image: string;
  date: string;
  excerpt: string;
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  details: string[];
}

export interface Experience {
  id: string;
  year: string;
  role: string;
  company: string;
  description: string;
}
