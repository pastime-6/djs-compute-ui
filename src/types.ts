export interface Project {
  id: string;
  number: string;
  title: string;
  domain: 'WEB ENGINEERING' | 'DATA SCIENCE' | 'ARTIFICIAL INTELLIGENCE' | 'EMBEDDED AI';
  status: 'COMPLETED' | 'ONGOING' | 'RECENT';
  description: string;
  tech: string[];
  problem: string;
  approach: string;
  architecture: string[];
  outcome: string;
}

export interface DomainCard {
  id: string;
  title: string;
  number: string;
  description: string;
  technologies: string[];
  iconName: string;
  accentColor: string;
  highlights: string[];
}

export interface ProcessStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
}

export interface CultureCard {
  title: string;
  tagline: string;
  description: string;
  icon: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  targetNumber?: number;
  suffix?: string;
  isPlaceholder?: boolean;
  description: string;
}

export interface TerminalLog {
  id: string;
  command: string;
  output: string | string[];
  timestamp: string;
  type?: 'system' | 'user' | 'success' | 'error';
}
