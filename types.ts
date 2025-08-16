export interface Project {
  title: string;
  description: string;
  technologies: string[];
  link: string;
  image: string;
}

export interface Skill {
  name: string;
  category: 'Languages' | 'Software' | 'Technical Skills';
}

export interface Experience {
    role: string;
    company: string;
    period: string;
    description: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}

export type Section = 'home' | 'about' | 'skills' | 'projects' | 'experience' | 'testimonials' | 'contact';