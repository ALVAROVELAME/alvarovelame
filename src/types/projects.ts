import type { IconName } from './common';
import type { TechKey } from './technology';

export interface ProjectLink {
  label: string;
  href: string;
  icon: IconName;
}

export type ProjectStatus = 'Em produção' | 'Em evolução';

export interface FlowNode {
  id: string;
  name: string;
  role: string;
  icon: IconName;
  tech: TechKey[];
  title: string;
  description: string;
  points: string[];
}

export interface ProjectStack {
  frontend: TechKey[];
  backend: TechKey[];
  data: TechKey[];
  infra: TechKey[];
  quality: TechKey[];
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  status: ProjectStatus;
  accent: string;
  previewUrl: string;
  screenshot?: string;
  highlights: string[];
  stack: ProjectStack;
  architecture: FlowNode[];
  featuredNodeId: string;
  links: ProjectLink[];
}
