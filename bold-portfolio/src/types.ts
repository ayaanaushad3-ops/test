export type Route = "home" | "work" | "about" | "archive" | "contact";

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  description: string;
  tags: string[];
  client: string;
  image?: string;
  link?: string;
}

export interface ArchiveItem {
  year: string;
  title: string;
  category: string;
  role: string;
  tech: string;
  link?: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  company: string;
  description: string;
}
