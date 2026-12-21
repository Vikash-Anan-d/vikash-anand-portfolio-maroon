export type AtmosphereMode = 'petals' | 'sun' | 'rain' | 'snow' | 'auto';

export type ProjectGroup = 'ai' | 'web';

export type ProjectMotif =
  | 'testforge'
  | 'lingua'
  | 'grounded'
  | 'vision'
  | 'soulchat'
  | 'codebench'
  | 'journal'
  | 'prompthub'
  | 'shortener'
  | 'skillswap';

export interface Project {
  id: string;
  title: string;
  group: ProjectGroup;
  category: string;
  motif: ProjectMotif;
  accent: string;
  secondaryAccent: string;
  summary: string;
  purpose: string;
  tech: string[];
  features: string[];
  observation?: string;
  review?: string;
  repo?: string;
  demo?: string;
}

export interface FieldNote {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  detail: string;
  tag: string;
  motif: 'nursync' | 'fintech' | 'elevate' | 'ignitia' | 'internship';
}

export interface SkillCategory {
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  eyebrow?: string;
  title: string;
  description: string;
  highlight?: string;
  tags?: string[];
}

export interface CredentialItem {
  title: string;
  issuer: string;
  category: string;
}
