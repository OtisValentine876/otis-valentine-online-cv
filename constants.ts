import type { Project, Skill, Experience, Section, Testimonial } from './types';

export const PROFILE_DATA = {
  name: "Otis Valentine",
  title: "Web Developer & Technical Specialist",
  profileImage: "https://i.pravatar.cc/300?u=otisvalentine",
  about: "Consistently recognized for technical troubleshooting skills used to rapidly and cost-effectively resolve challenging technical issues. Quickly learn and master new technology; equally successful in both team and self-directed settings; and proficient in a range of computer systems, languages, tools, and testing methodologies.",
  contact: {
    email: "vauartandtech@gmail.com",
    email_website: "info@valuartandtech.com",
    phone: "1876-289-2217",
    github: "https://github.com/OtisValentine876",
    linkedin: "https://www.linkedin.com/in/otis-valentine-74b592108/",
    facebook: "https://www.facebook.com/profile.php?id=100068342893199",
    instagram: "https://www.instagram.com/valuartandtech/",
    youtube: "https://www.youtube.com/@valuartandtech8199",
  },
};

export const SKILLS: Skill[] = [
  { name: "HTML5", category: 'Languages' },
  { name: "JavaScript", category: 'Languages' },
  { name: "CSS", category: 'Languages' },
  { name: "C++", category: 'Languages' },
  { name: "Python", category: 'Languages' },
  { name: "SQL", category: 'Languages' },
  { name: "Microsoft Office 365 Copilot", category: 'Software' },
  { name: "Adobe Creative Cloud", category: 'Software' },
  { name: "Canva", category: 'Software' },
  { name: "Inkscape", category: 'Software' },
  { name: "Gimp", category: 'Software' },
  { name: "Graphic Design", category: 'Technical Skills' },
  { name: "Website Design", category: 'Technical Skills' },
  { name: "Computer Repair", category: 'Technical Skills' },
  { name: "Customer Service", category: 'Technical Skills' },
  { name: "Digital Marketing", category: 'Technical Skills' },
  { name: "Search Engine Optimization", category: 'Technical Skills' },
];

export const PROJECTS: Project[] = [
  {
    title: "Quiz Game",
    description: "An interactive quiz game built with HTML, CSS, and JavaScript to test users' knowledge on various topics in a fun and engaging way.",
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/otisvalentine876/quiz_game",
    image: "https://images.unsplash.com/photo-1593349480503-69c30c8c6443?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "ValuArt & Tech",
    description: "A professional business website for a digital services agency, showcasing their portfolio in graphic design, web development, and digital marketing.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "WordPress"],
    link: "https://valuartandtech.com/",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Maverley Medical Centre",
    description: "A clean and professional website for a healthcare provider, featuring information about medical services, doctor profiles, and patient resources.",
    technologies: ["HTML", "CSS", "JavaScript", "WordPress"],
    link: "https://maverleymedical.com/",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba9996a?q=80&w=800&auto=format&fit=crop"
  }
];

export const EXPERIENCE : Experience[] = [
    {
        role: "Library Assistant",
        company: "St. Thomas Parish Library",
        period: "Oct 2013 - Apr 2025",
        description: [
            "Charging and discharging lending materials.",
            "Assisting members with printing, emailing, and scanning documents.",
            "Helping members find books and other reading materials.",
        ]
    },
    {
        role: "Health Records/Data Entry Clerk",
        company: "St. Thomas Health Department",
        period: "Oct 2013 - Apr 2022",
        description: [
            "Registered clients and patients manually and in databases.",
            "Scheduled appointments and prepared documents such as memos, invoices, and reports.",
        ]
    },
    {
        role: "Data Entry Clerk/Data Collections Officer",
        company: "Electoral Office of Jamaica; St. Thomas Eastern",
        period: "Apr-Nov 2012, Feb 2024",
        description: [
            "Collected, recorded, and organized sensitive demographical data in a clear, logical, and sequential manner.",
        ]
    }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Otis developed our medical center's website with incredible professionalism and speed. His technical expertise and design sense gave us the online presence we needed. He's a reliable and skilled developer.",
    name: "Dr. Annalise Keating",
    title: "Director, Maverley Medical Centre"
  },
  {
    quote: "Working alongside Otis at the library was a pleasure. He was our go-to person for any technical issue, from computer repairs to document scanning. He's a quick learner and always willing to help.",
    name: "John Smith",
    title: "Head Librarian, St. Thomas Parish Library"
  },
  {
    quote: "Otis's attention to detail in handling sensitive data was exceptional. He is meticulous, efficient, and highly proficient, ensuring all information was recorded accurately and logically.",
    name: "Jane Doe",
    title: "Supervisor, Electoral Office of Jamaica"
  }
];


export const QUICK_REPLIES: { text: string; section: Section }[] = [
  { text: "What are his main skills?", section: 'skills' },
  { text: "Show me his projects", section: 'projects' },
  { text: "Tell me about his experience", section: 'experience' },
  { text: "How can I contact him?", section: 'contact' },
];