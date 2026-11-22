import type { IconName } from './common';

export interface NavItem {
  id: string;
  label: string;
}

export interface Stat {
  value: number;
  label: string;
}

export interface Principle {
  title: string;
  description: string;
  icon: IconName;
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  summary: string;
  rotatingWords: string[];
  github: string;
  linkedin: string;
  stats: Stat[];
  principles: Principle[];
}
