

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
    suggestions?: string[]; 
}

export interface ChatState {
  isOpen: boolean;
  messages: Message[];
  isLoading: boolean;
}
export interface DigitalProduct {
  id: string; // Slug for routing
  image: string;
  type: "Code" | "Template" | "PDF" | "Course" | "UI Kit";
  skillLevel: "Beginner" | "Intermediate" | "Advanced";
  title: string;
  subtitle: string;
  price: string;
  description: string;
  features: string[];
  includedItems: { name: string; format: string }[];
  faqs: { question: string; answer: string }[];
}
