export interface Project {
  title: string;
  subtitle: string;
  description: string;
  art: string;
  cover?: string;
  categories: string[];
  stack: string[];
  status: string;
  features: string[];
  challenge: string;
  nodes: [string, string][];
  repo?: string;
  gallery?: { src: string; caption: string }[];
  demo?: string;
}
