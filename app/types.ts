export interface Project {
  id: string;
  title: string;
  description: string;
  category: "Web App" | "Marketing" | "Training";
  techStack: string[];
  link: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: "Development" | "Marketing" | "Tools";
}

export interface NavigationItem {
  name: string;
  path: string;
}

//chatbot
export interface Message {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export interface ChatState {
  isOpen: boolean;
  messages: Message[];
  isLoading: boolean;
}
export interface DigitalProduct {
  title: string;
  subtitle: string;
  price: string;
  description: string;
  features: string[];
  includedItems: { name: string; format: string }[];
  faqs: { question: string; answer: string }[];
}
